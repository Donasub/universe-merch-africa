import Link from "next/link";
import { listOrders } from "@/lib/orders";
import { ORDER_STATUSES } from "@/lib/data";
import { OrdersTable } from "../../orders-table";

export const metadata = { title: "Orders" };

export default async function AdminOrders({ searchParams }: PageProps<"/admin/orders">) {
  const sp = await searchParams;
  const status = typeof sp.status === "string" && ORDER_STATUSES.some((s) => s.id === sp.status) ? sp.status : undefined;
  const orders = await listOrders(status, 200);
  return (
    <div className="space-y-6">
      <h1 className="display text-5xl">Orders</h1>
      <nav className="flex flex-wrap gap-2">
        <Link href="/admin/orders" className={`rounded-full px-3.5 py-1.5 text-sm ${!status ? "bg-ink text-paper" : "border border-line"}`}>All</Link>
        {ORDER_STATUSES.map((s) => (
          <Link
            key={s.id}
            href={`/admin/orders?status=${s.id}`}
            className={`rounded-full px-3.5 py-1.5 text-sm ${status === s.id ? "bg-ink text-paper" : "border border-line hover:border-ink"}`}
          >
            {s.label}
          </Link>
        ))}
      </nav>
      <section className="rounded-3xl border border-line bg-white/50 p-6">
        <OrdersTable orders={orders} />
      </section>
    </div>
  );
}
