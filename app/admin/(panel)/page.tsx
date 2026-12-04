import Link from "next/link";
import { dashboardStats } from "@/lib/admin";
import { listOrders } from "@/lib/orders";
import { formatDate, naira } from "@/lib/format";
import { OrdersTable } from "../orders-table";

export default async function AdminHome() {
  const [s, recent] = await Promise.all([dashboardStats(), listOrders(undefined, 8)]);
  const days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() - (13 - i) * 86_400_000).toISOString().slice(0, 10);
    return { day: d, total: s.daily.find((x) => x.day === d)?.total ?? 0 };
  });
  const max = Math.max(1, ...days.map((d) => d.total));

  const tiles = [
    { label: "Revenue (all time)", value: naira(s.revenue), sub: `${s.paidOrders} paid orders` },
    { label: "Last 30 days", value: naira(s.revenue30), sub: `${s.orders30} orders` },
    { label: "To fulfil", value: s.toFulfil, sub: "Paid or being packed", href: "/admin/orders?status=paid" },
    { label: "Awaiting payment", value: s.pending, sub: "Checkout started", href: "/admin/orders?status=pending_payment" },
    { label: "Partner leads", value: s.newApplications, sub: "New applications", href: "/admin/applications" },
    { label: "Subscribers", value: s.subscribers, sub: "Drop alert list" },
  ];

  return (
    <div className="space-y-10">
      <header>
        <p className="eyebrow text-oxblood-2">Overview</p>
        <h1 className="display mt-2 text-5xl">Good to see you.</h1>
      </header>

      <div className="grid-cols-1 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {tiles.map((t) => {
          const inner = (
            <>
              <p className="text-sm text-ink-3">{t.label}</p>
              <p className="display mt-2 text-4xl tabular-nums">{t.value}</p>
              <p className="mt-1 text-xs text-ink-3">{t.sub}</p>
            </>
          );
          return t.href ? (
            <Link key={t.label} href={t.href} className="rounded-3xl border border-line bg-white/50 p-6 transition-colors hover:border-ink">
              {inner}
            </Link>
          ) : (
            <div key={t.label} className="rounded-3xl border border-line bg-white/50 p-6">{inner}</div>
          );
        })}
      </div>

      <div className="grid-cols-1 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        <section className="rounded-3xl border border-line bg-white/50 p-6">
          <h2 className="font-semibold">Revenue · last 14 days</h2>
          <div className="mt-6 flex h-48 items-end gap-1.5" role="img" aria-label="Daily paid revenue for the last 14 days">
            {days.map((d) => (
              <div key={d.day} className="group relative flex h-full flex-1 flex-col justify-end">
                <div
                  className="rounded-t-md bg-oxblood transition-colors group-hover:bg-gold"
                  style={{ height: `${Math.max(2, (d.total / max) * 100)}%`, opacity: d.total ? 1 : 0.15 }}
                />
                <span className="pointer-events-none absolute -top-8 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded-md bg-ink px-2 py-1 text-xs text-paper group-hover:block">
                  {naira(d.total)}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between text-xs text-ink-3">
            <span>{formatDate(new Date(days[0].day))}</span>
            <span>Today</span>
          </div>
        </section>
        <section className="rounded-3xl border border-line bg-white/50 p-6">
          <h2 className="font-semibold">Best sellers</h2>
          {s.top.length === 0 ? (
            <p className="mt-6 text-sm text-ink-3">No paid orders yet.</p>
          ) : (
            <ol className="mt-4 divide-y divide-line">
              {s.top.map((t, i) => (
                <li key={i} className="flex items-center justify-between gap-3 py-3 text-sm">
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{t.name}</span>
                    <span className="text-xs text-ink-3">{t.school}</span>
                  </span>
                  <span className="text-right tabular-nums">
                    {t.units} sold
                    <span className="block text-xs text-ink-3">{naira(t.revenue)}</span>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <section className="rounded-3xl border border-line bg-white/50 p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold">Recent orders</h2>
          <Link href="/admin/orders" className="text-sm underline underline-offset-4">View all</Link>
        </div>
        <OrdersTable orders={recent} />
      </section>
    </div>
  );
}
