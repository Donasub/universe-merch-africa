import "server-only";
import { randomBytes } from "node:crypto";
import { and, desc, eq, sql } from "drizzle-orm";
import { db, schema } from "./db";
import { deliveryFee, type DeliveryId } from "./data";
import { getProductsByIds } from "./catalog";

const { orders, orderItems, products, schools } = schema;

export type CartLine = { productId: number; color: string; size: string; quantity: number };

export type CheckoutInput = {
  name: string;
  email: string;
  phone: string;
  deliveryMethod: DeliveryId;
  address?: string;
  city?: string;
  state?: string;
  pickupSchool?: string;
  notes?: string;
  lines: CartLine[];
};

export class CheckoutError extends Error {}

function orderNumber() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = randomBytes(6);
  let out = "";
  for (const b of bytes) out += alphabet[b % alphabet.length];
  return `UMA-${out}`;
}

/** Prices every line from the database — the client's prices are never trusted. */
export async function priceCart(lines: CartLine[]) {
  const merged = new Map<string, CartLine>();
  for (const l of lines) {
    const key = `${l.productId}|${l.color}|${l.size}`;
    const prev = merged.get(key);
    merged.set(key, { ...l, quantity: Math.min(10, (prev?.quantity ?? 0) + Math.max(1, Math.floor(l.quantity))) });
  }
  const found = await getProductsByIds([...new Set([...merged.values()].map((l) => l.productId))]);
  const byId = new Map(found.map((p) => [p.id, p]));
  const priced = [];
  const qtyByProduct = new Map<number, number>();
  for (const l of merged.values()) {
    const p = byId.get(l.productId);
    if (!p || !p.active) throw new CheckoutError("An item in your bag is no longer available.");
    if (!p.colors.includes(l.color) || !p.sizes.includes(l.size))
      throw new CheckoutError(`Please re-select the size and colour for ${p.name}.`);
    qtyByProduct.set(p.id, (qtyByProduct.get(p.id) ?? 0) + l.quantity);
    priced.push({ line: l, product: p, lineTotal: p.price * l.quantity });
  }
  for (const [id, qty] of qtyByProduct) {
    const p = byId.get(id)!;
    if (p.stock < qty)
      throw new CheckoutError(
        p.stock === 0
          ? `${p.school.short} ${p.name} just sold out.`
          : `Only ${p.stock} left of ${p.school.short} ${p.name}.`,
      );
  }
  const subtotal = priced.reduce((s, l) => s + l.lineTotal, 0);
  return { priced, subtotal };
}

export async function createOrder(input: CheckoutInput, provider: "paystack" | "demo") {
  if (!input.lines.length) throw new CheckoutError("Your bag is empty.");
  const { priced, subtotal } = await priceCart(input.lines);
  const shippingFee = deliveryFee(input.deliveryMethod, subtotal);

  let pickupSchoolId: number | null = null;
  if (input.deliveryMethod === "pickup") {
    const [s] = await db.select().from(schools).where(eq(schools.slug, input.pickupSchool ?? "")).limit(1);
    if (!s) throw new CheckoutError("Choose the campus where you'll collect your order.");
    pickupSchoolId = s.id;
  }

  const number = orderNumber();
  const accessToken = randomBytes(16).toString("hex");

  const order = await db.transaction(async (tx) => {
    const [o] = await tx
      .insert(orders)
      .values({
        number,
        accessToken,
        email: input.email.toLowerCase(),
        name: input.name,
        phone: input.phone,
        deliveryMethod: input.deliveryMethod,
        address: input.deliveryMethod === "pickup" ? null : input.address,
        city: input.deliveryMethod === "pickup" ? null : input.city,
        state: input.deliveryMethod === "pickup" ? null : input.state,
        pickupSchoolId,
        notes: input.notes || null,
        subtotal,
        shippingFee,
        total: subtotal + shippingFee,
        paymentProvider: provider,
        status: "pending_payment",
      })
      .returning();
    await tx.insert(orderItems).values(
      priced.map(({ line, product }) => ({
        orderId: o.id,
        productId: product.id,
        productName: product.name,
        schoolName: product.school.name,
        art: product.art,
        label: product.label,
        color: line.color,
        size: line.size,
        unitPrice: product.price,
        quantity: line.quantity,
      })),
    );
    return o;
  });
  return order;
}

/** Idempotently moves an order from pending to paid and commits stock. */
export async function markOrderPaid(number: string, reference: string) {
  return db.transaction(async (tx) => {
    const [o] = await tx
      .update(orders)
      .set({ status: "paid", paymentReference: reference, paidAt: new Date() })
      .where(and(eq(orders.number, number), eq(orders.status, "pending_payment")))
      .returning();
    if (!o) return false;
    const items = await tx.select().from(orderItems).where(eq(orderItems.orderId, o.id));
    for (const it of items) {
      await tx
        .update(products)
        .set({
          stock: sql`max(0, ${products.stock} - ${it.quantity})`,
          sold: sql`${products.sold} + ${it.quantity}`,
        })
        .where(eq(products.id, it.productId));
    }
    return true;
  });
}

export async function getOrder(number: string) {
  const [o] = await db.select().from(orders).where(eq(orders.number, number)).limit(1);
  if (!o) return null;
  const [items, pickup] = await Promise.all([
    db.select().from(orderItems).where(eq(orderItems.orderId, o.id)),
    o.pickupSchoolId
      ? db.select().from(schools).where(eq(schools.id, o.pickupSchoolId)).limit(1)
      : Promise.resolve([]),
  ]);
  return { ...o, items, pickupSchool: pickup[0] ?? null };
}

export async function listOrders(status?: string, limit = 100) {
  return db
    .select()
    .from(orders)
    .where(status ? eq(orders.status, status) : undefined)
    .orderBy(desc(orders.createdAt), desc(orders.id))
    .limit(limit);
}
