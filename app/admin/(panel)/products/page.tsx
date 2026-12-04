import Link from "next/link";
import { Plus } from "lucide-react";
import { and, asc, eq, like, or, type SQL } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { naira } from "@/lib/format";
import { ProductArt } from "@/components/product-art";
import { quickUpdateProduct } from "../../actions";

export const metadata = { title: "Products" };

export default async function AdminProducts({ searchParams }: PageProps<"/admin/products">) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const school = typeof sp.school === "string" ? sp.school : "";
  const where: SQL[] = [];
  if (q) where.push(or(like(schema.products.name, `%${q}%`), like(schema.products.label, `%${q}%`))!);
  if (school) where.push(eq(schema.schools.slug, school));
  const [rows, schools] = await Promise.all([
    db
      .select({ p: schema.products, s: schema.schools })
      .from(schema.products)
      .innerJoin(schema.schools, eq(schema.products.schoolId, schema.schools.id))
      .where(where.length ? and(...where) : undefined)
      .orderBy(asc(schema.schools.name), asc(schema.products.id))
      .limit(500),
    db.select().from(schema.schools).orderBy(asc(schema.schools.name)),
  ]);

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="display text-5xl">Products</h1>
          <p className="mt-1 text-sm text-ink-3">{rows.length} shown{sp.saved ? " · Saved ✓" : ""}</p>
        </div>
        <Link href="/admin/products/new" className="btn btn-gold"><Plus className="size-4" /> New product</Link>
      </header>
      <form className="flex flex-wrap gap-2">
        <input name="q" defaultValue={q} placeholder="Search products…" className="field h-11 max-w-xs" />
        <select name="school" defaultValue={school} className="field h-11 w-auto">
          <option value="">All schools</option>
          {schools.map((s) => <option key={s.id} value={s.slug}>{s.name}</option>)}
        </select>
        <button className="btn btn-primary h-11">Filter</button>
      </form>
      <div className="overflow-x-auto rounded-3xl border border-line bg-white/50">
        <table className="w-full min-w-[52rem] text-left text-sm">
          <thead className="border-b border-line text-xs text-ink-3">
            <tr>
              <th className="px-4 py-3 font-medium">Product</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Sold</th>
              <th className="px-4 py-3 font-medium">Stock &amp; visibility</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map(({ p, s }) => (
              <tr key={p.id} className={p.active ? "" : "opacity-55"}>
                <td className="px-4 py-2.5">
                  <div className="flex items-center gap-3">
                    <span className="w-12 shrink-0 rounded-lg bg-paper-2">
                      <ProductArt art={p.art} color={p.colors[0]} accent={s.secondaryColor} label={p.label} shadow={false} className="w-full" />
                    </span>
                    <span>
                      <span className="block font-medium">{p.name}</span>
                      <span className="text-xs text-ink-3">{s.short} · {p.category}</span>
                    </span>
                  </div>
                </td>
                <td className="px-4 py-2.5 tabular-nums">{naira(p.price)}</td>
                <td className="px-4 py-2.5 tabular-nums">{p.sold}</td>
                <td className="px-4 py-2.5">
                  <form action={quickUpdateProduct} className="flex items-center gap-3">
                    <input type="hidden" name="id" value={p.id} />
                    <input
                      name="stock"
                      type="number"
                      min={0}
                      defaultValue={p.stock}
                      aria-label="Stock"
                      className={`field h-9 w-20 px-2 ${p.stock <= 10 ? "border-crimson/50" : ""}`}
                    />
                    <label className="flex items-center gap-1.5 text-xs">
                      <input type="checkbox" name="active" defaultChecked={p.active} className="accent-[var(--color-oxblood)]" /> Live
                    </label>
                    <button className="rounded-full border border-line px-3 py-1 text-xs hover:border-ink">Save</button>
                  </form>
                </td>
                <td className="px-4 py-2.5 text-right">
                  <Link href={`/admin/products/${p.id}`} className="text-xs font-semibold underline underline-offset-4">Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
