import Link from "next/link";
import type { Order } from "@/lib/db/schema";
import { formatDate, naira } from "@/lib/format";
import { StatusPill } from "./status-pill";

export function OrdersTable({ orders }: { orders: Order[] }) {
  if (!orders.length) return <p className="mt-6 text-sm text-ink-3">No orders yet. Place a test order from the store.</p>;
  return (
    <div className="mt-4 overflow-x-auto">
      <table className="w-full min-w-[40rem] text-left text-sm">
        <thead className="text-xs text-ink-3">
          <tr>
            <th className="py-2 font-medium">Order</th>
            <th className="py-2 font-medium">Customer</th>
            <th className="py-2 font-medium">Delivery</th>
            <th className="py-2 font-medium">Status</th>
            <th className="py-2 text-right font-medium">Total</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {orders.map((o) => (
            <tr key={o.id} className="hover:bg-paper-2/50">
              <td className="py-3">
                <Link href={`/admin/orders/${o.number}`} className="font-semibold underline-offset-4 hover:underline">{o.number}</Link>
                <span className="block text-xs text-ink-3">{formatDate(o.createdAt, true)}</span>
              </td>
              <td className="py-3">
                {o.name}
                <span className="block text-xs text-ink-3">{o.email}</span>
              </td>
              <td className="py-3 capitalize">{o.deliveryMethod}</td>
              <td className="py-3"><StatusPill status={o.status} /></td>
              <td className="py-3 text-right font-semibold tabular-nums">{naira(o.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
