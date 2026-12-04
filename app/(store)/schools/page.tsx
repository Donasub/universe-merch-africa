import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { listSchools } from "@/lib/catalog";
import { colorOf } from "@/lib/data";
import { Crest } from "@/components/crest";
import { PageHero } from "@/components/section-heading";

export const metadata: Metadata = { title: "Partner schools" };

const TABS = [
  { id: "", label: "All schools" },
  { id: "university", label: "Universities" },
  { id: "high_school", label: "High schools" },
];

export default async function SchoolsPage({ searchParams }: PageProps<"/schools">) {
  const sp = await searchParams;
  const tier = typeof sp.tier === "string" ? sp.tier : "";
  const q = typeof sp.q === "string" ? sp.q : "";
  const [rows, all] = await Promise.all([listSchools({ tier, q }), listSchools()]);
  const counts = {
    "": all.length,
    university: all.filter((r) => r.school.tier === "university").length,
    high_school: all.filter((r) => r.school.tier === "high_school").length,
  } as Record<string, number>;

  return (
    <>
      <PageHero
        eyebrow="Partner storefronts"
        title={
          <>
            Find your <span className="display-italic text-oxblood-2">school.</span>
          </>
        }
        intro="Every partner school gets its own storefront in its official colours. Pick yours to see everything licensed for your campus."
      >
        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <nav className="flex gap-1 rounded-full bg-paper-2 p-1" aria-label="School type">
            {TABS.map((t) => (
              <Link
                key={t.id}
                href={t.id ? `/schools?tier=${t.id}${q ? `&q=${encodeURIComponent(q)}` : ""}` : `/schools${q ? `?q=${encodeURIComponent(q)}` : ""}`}
                aria-current={tier === t.id ? "page" : undefined}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                  tier === t.id ? "bg-ink text-paper" : "text-ink-2 hover:text-ink"
                }`}
              >
                {t.label} <span className="opacity-60">{counts[t.id]}</span>
              </Link>
            ))}
          </nav>
          <form className="flex h-12 w-full max-w-sm items-center gap-2 rounded-full border border-line bg-white/50 pl-4 pr-1.5 focus-within:border-ink">
            {tier && <input type="hidden" name="tier" value={tier} />}
            <Search className="size-4 text-ink-3" />
            <input name="q" defaultValue={q} placeholder="Search by name or city" className="min-w-0 flex-1 bg-transparent text-sm outline-none" aria-label="Search schools" />
            <button className="btn btn-primary h-9 px-4 text-xs">Search</button>
          </form>
        </div>
      </PageHero>

      <section className="mx-auto max-w-[1400px] px-5 lg:px-8">
        {rows.length === 0 ? (
          <div className="rounded-[2rem] border border-dashed border-line px-6 py-20 text-center">
            <h2 className="display text-3xl">No school matches “{q}”.</h2>
            <p className="mt-2 text-ink-3">Is your school missing? Ask your administration to partner with us.</p>
            <Link href="/partner" className="btn btn-primary mt-6">
              Nominate your school
            </Link>
          </div>
        ) : (
          <ul className="grid-cols-1 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {rows.map(({ school: s, productCount }, i) => {
              const p = colorOf(s.primaryColor);
              return (
                <li key={s.slug} className="animate-rise" style={{ animationDelay: `${Math.min(i, 12) * 30}ms` }}>
                  <Link
                    href={`/schools/${s.slug}`}
                    className="card-lift group relative flex h-full items-center gap-5 overflow-hidden rounded-[1.75rem] border border-line bg-white/40 p-5"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-y-0 left-0 w-1.5 transition-all duration-500 group-hover:w-full group-hover:opacity-10"
                      style={{ background: p.hex }}
                    />
                    <Crest short={s.short} primary={s.primaryColor} secondary={s.secondaryColor} size={52} className="relative shrink-0" />
                    <span className="relative min-w-0 flex-1">
                      <span className="eyebrow block text-[0.6rem] text-ink-3">
                        {s.tier === "university" ? "University" : "High school"} · {s.city}
                      </span>
                      <span className="mt-1 block font-semibold leading-snug">{s.name}</span>
                      <span className="mt-1 block text-xs text-ink-3">{productCount} items in store</span>
                    </span>
                    <ArrowUpRight className="relative size-5 shrink-0 text-ink-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </>
  );
}
