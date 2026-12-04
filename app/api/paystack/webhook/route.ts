import { NextResponse, type NextRequest } from "next/server";
import { getOrder, markOrderPaid } from "@/lib/orders";
import { verifyWebhookSignature } from "@/lib/paystack";

// Configure in Paystack dashboard: Settings → API Keys & Webhooks → https://your-site/api/paystack/webhook
export async function POST(req: NextRequest) {
  const raw = await req.text();
  if (!verifyWebhookSignature(raw, req.headers.get("x-paystack-signature"))) {
    return NextResponse.json({ ok: false }, { status: 401 });
  }
  const event = JSON.parse(raw) as {
    event: string;
    data: { reference: string; amount: number; currency: string; status: string };
  };
  if (event.event === "charge.success" && event.data.status === "success") {
    const number = event.data.reference.replace(/-R[0-9A-Z]+$/, "");
    const order = await getOrder(number);
    if (order && event.data.amount === order.total * 100 && event.data.currency === "NGN") {
      await markOrderPaid(order.number, event.data.reference);
    }
  }
  return NextResponse.json({ ok: true });
}
