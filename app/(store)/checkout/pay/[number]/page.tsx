import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CreditCard, Landmark, Lock, Smartphone } from "lucide-react";
import { getOrder } from "@/lib/orders";
import { naira } from "@/lib/format";
import { confirmDemoPayment } from "../../actions";

export const metadata: Metadata = { title: "Complete payment", robots: { index: false } };

export default async function DemoPayPage({ params, searchParams }: PageProps<"/checkout/pay/[number]">) {
  const [{ number }, sp] = await Promise.all([params, searchParams]);
  const order = await getOrder(number);
  if (!order || order.accessToken !== sp.t) notFound();
  if (order.status !== "pending_payment") redirect(`/orders/${order.number}?t=${order.accessToken}`);

  return (
    <div className="mx-auto max-w-lg px-5 py-16">
      <div className="overflow-hidden rounded-[2rem] border border-line bg-white/70 shadow-xl">
        <div className="bg-ink px-7 py-6 text-paper">
          <p className="eyebrow text-gold">Demo payment</p>
          <p className="mt-2 text-sm text-paper/70">Order {order.number}</p>
          <p className="display mt-1 text-5xl">{naira(order.total)}</p>
          <p className="mt-2 text-sm text-paper/70">{order.email}</p>
        </div>
        <div className="space-y-4 p-7">
          <p className="rounded-xl bg-gold/20 px-4 py-3 text-sm text-ink-2">
            This store is running without a Paystack key, so payments are simulated. Add{" "}
            <code className="rounded bg-white px-1">PAYSTACK_SECRET_KEY</code> to take real payments.
          </p>
          <div className="grid grid-cols-3 gap-2 text-center text-xs text-ink-2">
            {[
              [CreditCard, "Card"],
              [Landmark, "Transfer"],
              [Smartphone, "USSD"],
            ].map(([Icon, label]) => {
              const I = Icon as typeof CreditCard;
              return (
                <span key={label as string} className="flex flex-col items-center gap-2 rounded-2xl border border-line py-4">
                  <I className="size-5 text-oxblood" />
                  {label as string}
                </span>
              );
            })}
          </div>
          <form action={confirmDemoPayment}>
            <input type="hidden" name="number" value={order.number} />
            <input type="hidden" name="token" value={order.accessToken} />
            <button className="btn btn-primary h-14 w-full text-base">
              <Lock className="size-4" /> Simulate successful payment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
