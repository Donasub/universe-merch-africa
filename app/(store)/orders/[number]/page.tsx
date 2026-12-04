import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, PartyPopper, XCircle } from "lucide-react";
import { getOrder } from "@/lib/orders";
import { colorOf, DELIVERY_OPTIONS, statusLabel } from "@/lib/data";
import { formatDate, naira } from "@/lib/format";
import { ProductArt } from "@/components/product-art";
import { ClearCart } from "@/components/clear-cart";
import { retryPayment } from "../../checkout/actions";

export const metadata: Metadata = { title: "Your order", robots: { index: false } };

export default async function OrderPage({ params, searchParams }: PageProps<"/orders/[number]">) {
  const [{ number }, sp] = await Promise.all([params, searchParams]);
  const order = await getOrder(number);
  if (!order || order.accessToken !== sp.t) notFound();

  const pickup = order.deliveryMethod === "pickup";
  const steps = pickup
    ? ["paid", "processing", "ready_for_pickup", "delivered"]
    : ["paid", "processing", "shipped", "delivered"];
  const labels: Record<string, string> = pickup ? { delivered: "Collected" } : {};
  const currentIndex = steps.indexOf(order.status);
  const paid = order.status !== "pending_payment" && order.status !== "cancelled";
  const justPlaced = sp.placed === "1" && paid;
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === order.deliveryMethod);

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 lg:px-8 lg:py-16">
      {justPlaced && <ClearCart />}
      <div className="text-center">
        {order.status === "pending_payment" ? (
          <Clock className="mx-auto size-12 text-gold" />
        ) : order.status === "cancelled" ? (
          <XCircle className="mx-auto size-12 text-crimson" />
        ) : (
          <PartyPopper className="mx-auto size-12 text-oxblood" />
        )}
        <p className="eyebrow mt-6 text-oxblood-2">Order {order.number}</p>
        <h1 className="display mt-3 text-[clamp(2.6rem,6vw,4.8rem)]">
          {order.status === "pending_payment" ? (
            <>Awaiting payment.</>
          ) : order.status === "cancelled" ? (
            <>Order cancelled.</>
          ) : justPlaced ? (
            <>
              You&apos;re all set, <span className="display-italic text-oxblood-2">{order.name.split(" ")[0]}.</span>
            </>
          ) : (
            <>{statusLabel(order.status)}.</>
          )}
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-ink-2">
          {order.status === "pending_payment"
            ? "We haven't received payment for this order yet. If you were charged, it can take a minute to confirm."
            : order.status === "cancelled"
              ? "This order was cancelled. If you were charged, a refund is on its way."
              : `Bookmark this page — it's your receipt and live tracker. You can also look it up any time with ${order.number} and ${order.email}.`}
        </p>
        {order.status === "pending_payment" && (
          <form action={retryPayment} className="mt-6">
            <input type="hidden" name="number" value={order.number} />
            <input type="hidden" name="token" value={order.accessToken} />
            <button className="btn btn-gold">Complete payment · {naira(order.total)}</button>
          </form>
        )}
      </div>

      {paid && (
        <ol className="mx-auto mt-14 grid max-w-3xl grid-cols-4">
          {steps.map((s, i) => {
            const done = i <= currentIndex;
            return (
              <li key={s} className="relative flex flex-col items-center text-center">
                {i > 0 && (
                  <span className={`absolute right-1/2 top-5 h-0.5 w-full ${i <= currentIndex ? "bg-oxblood" : "bg-paper-3"}`} />
                )}
                <span
                  className={`relative grid size-10 place-items-center rounded-full border-2 ${
                    done ? "border-oxblood bg-oxblood text-paper" : "border-paper-3 bg-paper text-ink-3"
                  }`}
                >
                  {done ? <Check className="size-4" /> : <span className="text-xs font-bold">{i + 1}</span>}
                </span>
                <span className={`mt-3 text-xs font-semibold sm:text-sm ${done ? "" : "text-ink-3"}`}>
                  {labels[s] ?? statusLabel(s)}
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <div className="grid-cols-1 mt-16 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <section className="rounded-[2rem] border border-line bg-white/40 p-6">
          <h2 className="eyebrow text-ink-3">Items</h2>
          <ul className="mt-4 divide-y divide-line">
            {order.items.map((it) => (
              <li key={it.id} className="flex items-center gap-4 py-4">
                <span className="w-20 shrink-0 rounded-2xl bg-paper-2">
                  <ProductArt art={it.art} color={it.color} label={it.label} shadow={false} className="w-full p-1.5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="eyebrow block text-[0.6rem] text-oxblood-2">{it.schoolName}</span>
                  <span className="block font-semibold">{it.productName}</span>
                  <span className="text-sm text-ink-3">
                    {colorOf(it.color).name} · {it.size} · Qty {it.quantity}
                  </span>
                </span>
                <span className="font-semibold tabular-nums">{naira(it.unitPrice * it.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt className="text-ink-2">Subtotal</dt><dd>{naira(order.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-ink-2">Delivery</dt><dd>{order.shippingFee ? naira(order.shippingFee) : "Free"}</dd></div>
            <div className="flex justify-between pt-2 text-base font-semibold"><dt>Total</dt><dd>{naira(order.total)}</dd></div>
          </dl>
        </section>
        <aside className="space-y-4">
          <div className="rounded-[2rem] bg-paper-2/80 p-6 text-sm">
            <h2 className="eyebrow text-ink-3">{delivery?.name}</h2>
            {pickup ? (
              <p className="mt-3 leading-relaxed">
                <strong>{order.pickupSchool?.name}</strong>
                <br />
                Friday batch drop, 12–5pm. We&apos;ll text {order.phone} with the pickup point and your collection code.
              </p>
            ) : (
              <p className="mt-3 leading-relaxed">
                <strong>{order.name}</strong>
                <br />
                {order.address}
                <br />
                {order.city}, {order.state}
                <br />
                {order.phone}
              </p>
            )}
            <p className="mt-3 text-ink-3">{delivery?.eta}</p>
          </div>
          <div className="rounded-[2rem] bg-paper-2/80 p-6 text-sm">
            <h2 className="eyebrow text-ink-3">Payment</h2>
            <p className="mt-3">
              {order.paidAt ? `Paid ${formatDate(order.paidAt, true)}` : "Not yet paid"}
              <br />
              <span className="text-ink-3">
                via {order.paymentProvider === "demo" ? "Demo checkout" : "Paystack"}
                {order.paymentReference && ` · ${order.paymentReference}`}
              </span>
            </p>
          </div>
          <Link href="/contact" className="block text-center text-sm text-ink-2 underline underline-offset-4">
            Need help with this order?
          </Link>
        </aside>
      </div>
    </div>
  );
}
