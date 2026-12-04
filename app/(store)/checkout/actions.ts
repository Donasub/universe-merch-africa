"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { z } from "zod";
import { CheckoutError, createOrder, getOrder, markOrderPaid } from "@/lib/orders";
import { initializeTransaction, paystackEnabled } from "@/lib/paystack";

export type CheckoutState = { error?: string; fields?: Record<string, string>; values?: Record<string, string> } | null;

const lineSchema = z.object({
  productId: z.number().int().positive(),
  color: z.string().max(20),
  size: z.string().max(10),
  quantity: z.number().int().min(1).max(10),
});

const schema = z
  .object({
    name: z.string().trim().min(2, "Enter your full name").max(80),
    email: z.string().trim().email("Enter a valid email"),
    phone: z
      .string()
      .trim()
      .regex(/^(\+?234|0)[789][01]\d{8}$/, "Enter a valid Nigerian phone number, e.g. 0803 123 4567"),
    deliveryMethod: z.enum(["pickup", "standard", "express"]),
    pickupSchool: z.string().optional(),
    address: z.string().trim().max(200).optional(),
    city: z.string().trim().max(60).optional(),
    state: z.string().trim().max(40).optional(),
    notes: z.string().trim().max(500).optional(),
    lines: z.array(lineSchema).min(1, "Your bag is empty").max(30),
  })
  .superRefine((v, ctx) => {
    if (v.deliveryMethod === "pickup" && !v.pickupSchool)
      ctx.addIssue({ code: "custom", path: ["pickupSchool"], message: "Choose your pickup campus" });
    if (v.deliveryMethod !== "pickup") {
      if (!v.address || v.address.length < 6) ctx.addIssue({ code: "custom", path: ["address"], message: "Enter your street address" });
      if (!v.city) ctx.addIssue({ code: "custom", path: ["city"], message: "Enter your city" });
      if (!v.state) ctx.addIssue({ code: "custom", path: ["state"], message: "Choose your state" });
    }
  });

async function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host") ?? "localhost:3000";
  const proto = h.get("x-forwarded-proto") ?? (host.startsWith("localhost") ? "http" : "https");
  return `${proto}://${host}`;
}

export async function placeOrder(_: CheckoutState, form: FormData): Promise<CheckoutState> {
  let lines: unknown = [];
  try {
    lines = JSON.parse(String(form.get("lines") ?? "[]"));
  } catch {}
  const raw = Object.fromEntries(form);
  const values: Record<string, string> = {};
  for (const k of ["name", "email", "phone", "address", "city", "state", "notes", "pickupSchool"]) values[k] = String(raw[k] ?? "");
  const parsed = schema.safeParse({ ...raw, phone: String(raw.phone ?? "").replace(/[\s()-]/g, ""), lines });
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const i of parsed.error.issues) fields[String(i.path[0])] ??= i.message;
    return { error: fields.lines ?? "Please check the highlighted fields.", fields, values };
  }

  const provider = paystackEnabled() ? "paystack" : "demo";
  let destination: string;
  try {
    const order = await createOrder(parsed.data, provider);
    if (provider === "paystack") {
      destination = await initializeTransaction({
        email: order.email,
        amountNaira: order.total,
        reference: order.number,
        callbackUrl: `${await siteUrl()}/checkout/callback`,
        metadata: { order_number: order.number, customer: order.name },
      });
    } else {
      destination = `/checkout/pay/${order.number}?t=${order.accessToken}`;
    }
  } catch (err) {
    if (err instanceof CheckoutError) return { error: err.message, values };
    console.error(err);
    return { error: "We couldn't start your payment. Please try again in a moment.", values };
  }
  redirect(destination);
}

/** Demo-mode payment confirmation. Disabled whenever Paystack is configured. */
export async function confirmDemoPayment(form: FormData) {
  const number = String(form.get("number"));
  const token = String(form.get("token"));
  const order = await getOrder(number);
  if (!order || order.accessToken !== token || order.paymentProvider !== "demo" || paystackEnabled()) {
    redirect("/");
  }
  await markOrderPaid(number, `DEMO-${Date.now()}`);
  redirect(`/orders/${number}?t=${token}&placed=1`);
}

/** Restart Paystack payment for an order that is still pending. */
export async function retryPayment(form: FormData) {
  const number = String(form.get("number"));
  const token = String(form.get("token"));
  const order = await getOrder(number);
  if (!order || order.accessToken !== token || order.status !== "pending_payment") redirect("/");
  if (!paystackEnabled() || order.paymentProvider === "demo") redirect(`/checkout/pay/${number}?t=${token}`);
  // Paystack rejects reused references, so suffix retries.
  const url = await initializeTransaction({
    email: order.email,
    amountNaira: order.total,
    reference: `${order.number}-R${Date.now().toString(36).toUpperCase()}`,
    callbackUrl: `${await siteUrl()}/checkout/callback`,
    metadata: { order_number: order.number },
  });
  redirect(url);
}
