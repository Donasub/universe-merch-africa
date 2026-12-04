import { desc } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { formatDate } from "@/lib/format";
import { updateApplication } from "../../actions";
import { StatusPill } from "../../status-pill";

export const metadata = { title: "Partner applications" };

export default async function Applications() {
  const apps = await db.select().from(schema.partnerApplications).orderBy(desc(schema.partnerApplications.createdAt));
  return (
    <div className="space-y-6">
      <h1 className="display text-5xl">Partner applications</h1>
      {apps.length === 0 && <p className="text-ink-3">No applications yet. They&apos;ll appear here when schools apply on the Partner page.</p>}
      <div className="grid-cols-1 grid gap-4 xl:grid-cols-2">
        {apps.map((a) => (
          <article key={a.id} className="rounded-3xl border border-line bg-white/50 p-6">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold">{a.schoolName}</h2>
                <p className="text-xs capitalize text-ink-3">{a.tier.replace("_", " ")} · {a.studentCount || "size n/a"} · {formatDate(a.createdAt)}</p>
              </div>
              <StatusPill status={a.status} />
            </div>
            <p className="mt-4 text-sm">
              {a.contactName}, {a.role}<br />
              <a href={`mailto:${a.email}`} className="underline">{a.email}</a> · <a href={`tel:${a.phone}`} className="underline">{a.phone}</a>
            </p>
            {a.message && <p className="mt-3 rounded-xl bg-paper-2 p-3 text-sm text-ink-2">{a.message}</p>}
            <form action={updateApplication} className="mt-4 flex gap-2">
              <input type="hidden" name="id" value={a.id} />
              <select name="status" defaultValue={a.status} className="field h-10 w-auto text-sm">
                {["new", "contacted", "onboarding", "live", "declined"].map((s) => (
                  <option key={s} value={s} className="capitalize">{s}</option>
                ))}
              </select>
              <button className="btn btn-primary h-10 text-xs">Update</button>
            </form>
          </article>
        ))}
      </div>
    </div>
  );
}
