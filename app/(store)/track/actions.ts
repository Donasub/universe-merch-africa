"use server";

import { redirect } from "next/navigation";
import { getOrder } from "@/lib/orders";

export async function trackOrder(_: string | null, form: FormData): Promise<string | null> {
  const number = String(form.get("number") ?? "").trim().toUpperCase();
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!number || !email) return "Enter your order number and email.";
  const order = await getOrder(number.startsWith("UMA-") ? number : `UMA-${number}`);
  if (!order || order.email !== email) return "We couldn't find an order with those details. Check your receipt email.";
  redirect(`/orders/${order.number}?t=${order.accessToken}`);
}
