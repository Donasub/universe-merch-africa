"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { eq } from "drizzle-orm";
import { z } from "zod";
import { checkPassword, createSession, destroySession, requireAdmin } from "@/lib/auth";
import { db, schema } from "@/lib/db";
import { CATEGORIES, ORDER_STATUSES, PALETTE } from "@/lib/data";
import { markOrderPaid } from "@/lib/orders";

export async function login(_: string | null, form: FormData): Promise<string | null> {
  const pw = String(form.get("password") ?? "");
  // Small delay blunts brute-force attempts.
  await new Promise((r) => setTimeout(r, 400));
  if (!checkPassword(pw)) return "Incorrect password.";
  await createSession();
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateOrderStatus(form: FormData) {
  await requireAdmin();
  const number = String(form.get("number"));
  const status = String(form.get("status"));
  if (!ORDER_STATUSES.some((s) => s.id === status)) return;
  const [order] = await db.select().from(schema.orders).where(eq(schema.orders.number, number)).limit(1);
  if (!order) return;
  if (order.status === "pending_payment" && status === "paid") {
    // Manual confirmation (e.g. bank transfer) — commits stock too.
    await markOrderPaid(number, `MANUAL-${Date.now()}`);
  } else {
    await db.update(schema.orders).set({ status }).where(eq(schema.orders.number, number));
  }
  revalidatePath("/admin", "layout");
}

const productSchema = z.object({
  name: z.string().trim().min(2).max(120),
  price: z.coerce.number().int().min(100).max(10_000_000),
  compareAtPrice: z.coerce.number().int().min(0).max(10_000_000).optional(),
  stock: z.coerce.number().int().min(0).max(100_000),
  description: z.string().trim().min(10).max(2000),
  label: z.string().trim().min(1).max(24),
  category: z.enum(CATEGORIES.map((c) => c.slug) as [string, ...string[]]),
  art: z.enum(["hoodie", "tee", "cap", "bucket", "jacket", "tote"]),
  colors: z.array(z.enum(Object.keys(PALETTE) as [string, ...string[]])).min(1, "Pick at least one colour"),
  sizes: z.array(z.string()).min(1, "Pick at least one size"),
  details: z.string().max(1000),
  schoolId: z.coerce.number().int().positive(),
});

export type ProductFormState = { error?: string } | null;

function slugify(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function saveProduct(_: ProductFormState, form: FormData): Promise<ProductFormState> {
  await requireAdmin();
  const id = Number(form.get("id")) || null;
  const parsed = productSchema.safeParse({
    ...Object.fromEntries(form),
    compareAtPrice: form.get("compareAtPrice") || undefined,
    colors: form.getAll("colors"),
    sizes: form.getAll("sizes"),
  });
  if (!parsed.success) {
    const i = parsed.error.issues[0];
    return { error: `${String(i.path[0] ?? "")}: ${i.message}` };
  }
  const d = parsed.data;
  const values = {
    name: d.name,
    price: d.price,
    compareAtPrice: d.compareAtPrice && d.compareAtPrice > d.price ? d.compareAtPrice : null,
    stock: d.stock,
    description: d.description,
    label: d.label.toUpperCase(),
    category: d.category,
    art: d.art,
    colors: d.colors,
    sizes: d.sizes,
    details: d.details
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean),
    schoolId: d.schoolId,
    active: form.get("active") === "on",
    featured: form.get("featured") === "on",
    isNew: form.get("isNew") === "on",
  };
  if (id) {
    await db.update(schema.products).set(values).where(eq(schema.products.id, id));
  } else {
    const [school] = await db.select().from(schema.schools).where(eq(schema.schools.id, d.schoolId)).limit(1);
    if (!school) return { error: "School not found" };
    const slug = `${school.slug}-${slugify(d.name)}-${Date.now().toString(36)}`;
    await db.insert(schema.products).values({ ...values, slug });
  }
  revalidatePath("/", "layout");
  redirect("/admin/products?saved=1");
}

export async function quickUpdateProduct(form: FormData) {
  await requireAdmin();
  const id = Number(form.get("id"));
  const stock = Math.max(0, Math.floor(Number(form.get("stock"))));
  const active = form.get("active") === "on";
  if (!id || !Number.isFinite(stock)) return;
  await db.update(schema.products).set({ stock, active }).where(eq(schema.products.id, id));
  revalidatePath("/admin/products");
}

export async function updateApplication(form: FormData) {
  await requireAdmin();
  const id = Number(form.get("id"));
  const status = String(form.get("status"));
  if (!["new", "contacted", "onboarding", "live", "declined"].includes(status)) return;
  await db.update(schema.partnerApplications).set({ status }).where(eq(schema.partnerApplications.id, id));
  revalidatePath("/admin/applications");
}

export async function toggleMessage(form: FormData) {
  await requireAdmin();
  const id = Number(form.get("id"));
  const handled = form.get("handled") === "1";
  await db.update(schema.messages).set({ handled }).where(eq(schema.messages.id, id));
  revalidatePath("/admin/messages");
}
