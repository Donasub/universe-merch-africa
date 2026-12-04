import "server-only";
import { and, desc, eq, gte, inArray, sql } from "drizzle-orm";
import { db, schema } from "./db";

const PAID = ["paid", "processing", "shipped", "ready_for_pickup", "delivered"];

export async function dashboardStats() {
  const { orders, orderItems, partnerApplications, messages, subscribers } = schema;
  const since = new Date(Date.now() - 30 * 86_400_000);
  const [[revenue], [last30], [pending], [toFulfil], [apps], [msgs], [subs], top, daily] = await Promise.all([
    db.select({ total: sql<number>`coalesce(sum(${orders.total}),0)`, count: sql<number>`count(*)` }).from(orders).where(inArray(orders.status, PAID)),
    db
      .select({ total: sql<number>`coalesce(sum(${orders.total}),0)`, count: sql<number>`count(*)` })
      .from(orders)
      .where(and(inArray(orders.status, PAID), gte(orders.createdAt, since))),
    db.select({ count: sql<number>`count(*)` }).from(orders).where(eq(orders.status, "pending_payment")),
    db.select({ count: sql<number>`count(*)` }).from(orders).where(inArray(orders.status, ["paid", "processing"])),
    db.select({ count: sql<number>`count(*)` }).from(partnerApplications).where(eq(partnerApplications.status, "new")),
    db.select({ count: sql<number>`count(*)` }).from(messages).where(eq(messages.handled, false)),
    db.select({ count: sql<number>`count(*)` }).from(subscribers),
    db
      .select({
        name: orderItems.productName,
        school: orderItems.schoolName,
        units: sql<number>`sum(${orderItems.quantity})`,
        revenue: sql<number>`sum(${orderItems.quantity} * ${orderItems.unitPrice})`,
      })
      .from(orderItems)
      .innerJoin(orders, eq(orders.id, orderItems.orderId))
      .where(inArray(orders.status, PAID))
      .groupBy(orderItems.productId)
      .orderBy(desc(sql`sum(${orderItems.quantity})`))
      .limit(5),
    db
      .select({
        day: sql<string>`date(${orders.createdAt}, 'unixepoch')`,
        total: sql<number>`sum(${orders.total})`,
      })
      .from(orders)
      .where(and(inArray(orders.status, PAID), gte(orders.createdAt, new Date(Date.now() - 14 * 86_400_000))))
      .groupBy(sql`date(${orders.createdAt}, 'unixepoch')`),
  ]);
  return {
    revenue: Number(revenue.total),
    paidOrders: Number(revenue.count),
    revenue30: Number(last30.total),
    orders30: Number(last30.count),
    pending: Number(pending.count),
    toFulfil: Number(toFulfil.count),
    newApplications: Number(apps.count),
    openMessages: Number(msgs.count),
    subscribers: Number(subs.count),
    top: top.map((t) => ({ ...t, units: Number(t.units), revenue: Number(t.revenue) })),
    daily: daily.map((d) => ({ day: d.day, total: Number(d.total) })),
  };
}
