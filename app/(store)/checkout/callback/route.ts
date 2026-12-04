import { NextResponse, type NextRequest } from "next/server";
import { getOrder, markOrderPaid } from "@/lib/orders";
import { verifyTransaction } from "@/lib/paystack";

// Paystack redirects here after payment with ?reference=...
export async function GET(req: NextRequest) {
  const reference = req.nextUrl.searchParams.get("reference") ?? req.nextUrl.searchParams.get("trxref");
  if (!reference) return NextResponse.redirect(new URL("/", req.url));
  const number = reference.replace(/-R[0-9A-Z]+$/, "");
  const order = await getOrder(number);
  if (!order) return NextResponse.redirect(new URL("/", req.url));

  const tx = await verifyTransaction(reference);
  if (tx && tx.status === "success" && tx.amount === order.total * 100 && tx.currency === "NGN") {
    await markOrderPaid(order.number, reference);
  }
  return NextResponse.redirect(new URL(`/orders/${order.number}?t=${order.accessToken}&placed=1`, req.url));
}
