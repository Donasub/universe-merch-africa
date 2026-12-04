import { asc, desc } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { toggleMessage } from "../../actions";

export const metadata = { title: "Messages" };

export default async function Messages() {
  const msgs = await db
    .select()
    .from(schema.messages)
    .orderBy(asc(schema.messages.handled), desc(schema.messages.createdAt));
  return (
    <div className="space-y-6">
      <h1 className="display text-5xl">Messages</h1>
      {msgs.length === 0 && <p className="text-ink-3">No messages yet.</p>}
      <div className="space-y-3">
        {msgs.map((m) => (
          <article key={m.id} className={`rounded-3xl border border-line bg-white/50 p-6 ${m.handled ? "opacity-60" : ""}`}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-semibold">{m.name} <span className="font-normal text-ink-3">· <a href={`mailto:${m.email}`} className="underline">{m.email}</a></span></p>
                <p className="text-xs capitalize text-ink-3">{m.topic}{m.orderNumber ? ` · ${m.orderNumber}` : ""} · {formatDate(m.createdAt, true)}</p>
              </div>
              <form action={toggleMessage}>
                <input type="hidden" name="id" value={m.id} />
                <input type="hidden" name="handled" value={m.handled ? "0" : "1"} />
                <button className="rounded-full border border-line px-3 py-1 text-xs hover:border-ink">{m.handled ? "Reopen" : "Mark handled"}</button>
              </form>
            </div>
            <p className="mt-3 whitespace-pre-line text-sm text-ink-2">{m.body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
