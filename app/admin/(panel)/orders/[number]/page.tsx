import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { getOrder } from "@/lib/orders";
import { colorOf, DELIVERY_OPTIONS, ORDER_STATUSES } from "@/lib/data";
import { formatDate, naira } from "@/lib/format";
import { updateOrderStatus } from "../../../actions";
import { StatusPill } from "../../../status-pill";

export default async function AdminOrder({ params }: PageProps<"/admin/orders/[number]">) {
  const { number } = await params;
  const order = await getOrder(number);
  if (!order) notFound();
  const delivery = DELIVERY_OPTIONS.find((d) => d.id === order.deliveryMethod);
  return (
    <div className="space-y-8">
      <Link href="/admin/orders" className="inline-flex items-center gap-2 text-sm text-ink-3 hover:text-ink">
        <ArrowLeft className="size-4" /> All orders
      </Link>
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-5xl">{order.number}</h1>
          <p className="mt-2 flex items-center gap-3 text-sm text-ink-3">
            Placed {formatDate(order.createdAt, true)} <StatusPill status={order.status} />
          </p>
        </div>
        <form action={updateOrderStatus} className="flex items-center gap-2">
          <input type="hidden" name="number" value={order.number} />
          <select name="status" defaultValue={order.status} className="field h-11 w-auto">
            {ORDER_STATUSES.map((s) => (
              <option key={s.id} value={s.id}>{s.label}</option>
            ))}
          </select>
          <button className="btn btn-primary h-11">Update</button>
        </form>
      </header>

      <div className="grid-cols-1 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <section className="rounded-3xl border border-line bg-white/50 p-6">
          <h2 className="font-semibold">Items</h2>
          <table className="mt-4 w-full text-sm">
            <tbody className="divide-y divide-line">
              {order.items.map((it) => (
                <tr key={it.id}>
                  <td className="py-3">
                    <span className="font-medium">{it.productName}</span>
                    <span className="block text-xs text-ink-3">{it.schoolName} · {colorOf(it.color).name} · {it.size}</span>
                  </td>
                  <td className="py-3 text-center">×{it.quantity}</td>
                  <td className="py-3 text-right tabular-nums">{naira(it.unitPrice * it.quantity)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <dl className="mt-4 space-y-1.5 border-t border-line pt-4 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{naira(order.subtotal)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{naira(order.shippingFee)}</dd></div>
            <div className="flex justify-between font-semibold"><dt>Total</dt><dd>{naira(order.total)}</dd></div>
          </dl>
        </section>
        <div className="space-y-6">
          <section className="rounded-3xl border border-line bg-white/50 p-6 text-sm">
            <h2 className="font-semibold">Customer</h2>
            <p className="mt-3 leading-relaxed">
              {order.name}<br />
              <a href={`mailto:${order.email}`} className="underline">{order.email}</a><br />
              <a href={`tel:${order.phone}`} className="underline">{order.phone}</a>
            </p>
            {order.notes && <p className="mt-3 rounded-xl bg-paper-2 p-3"><strong>Note:</strong> {order.notes}</p>}
          </section>
          <section className="rounded-3xl border border-line bg-white/50 p-6 text-sm">
            <h2 className="font-semibold">{delivery?.name}</h2>
            <p className="mt-3 leading-relaxed">
              {order.deliveryMethod === "pickup" ? order.pickupSchool?.name : <>{order.address}<br />{order.city}, {order.state}</>}
            </p>
          </section>
          <section className="rounded-3xl border border-line bg-white/50 p-6 text-sm">
            <h2 className="font-semibold">Payment</h2>
            <p className="mt-3 leading-relaxed">
              {order.paymentProvider === "demo" ? "Demo checkout" : "Paystack"}<br />
              {order.paymentReference ?? "No reference yet"}<br />
              {order.paidAt ? `Paid ${formatDate(order.paidAt, true)}` : "Unpaid"}
            </p>
            <Link href={`/orders/${order.number}?t=${order.accessToken}`} target="_blank" className="mt-3 inline-flex items-center gap-1.5 underline">
              Customer view <ExternalLink className="size-3.5" />
            </Link>
          </section>
        </div>
      </div>
    </div>
  );
}
