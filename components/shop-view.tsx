import Link from "next/link";
import { Suspense } from "react";
import { ChevronLeft, ChevronRight, PackageSearch } from "lucide-react";
import { listProducts, schoolOptions, type SortKey } from "@/lib/catalog";
import { ProductGrid } from "./product-grid";
import { ShopFilters, SortSelect } from "./shop-filters";

export type ShopSearchParams = Record<string, string | string[] | undefined>;

function one(v: string | string[] | undefined) {
  return Array.isArray(v) ? v[0] : v;
}

export function parseShopParams(sp: ShopSearchParams) {
  const price = one(sp.price) ?? "";
  const [min, max] = price.split("-").map((n) => (n ? Number(n) : undefined));
  return {
    q: one(sp.q)?.slice(0, 60),
    school: one(sp.school),
    category: one(sp.category),
    tier: one(sp.tier),
    size: one(sp.size),
    min: Number.isFinite(min) ? min : undefined,
    max: Number.isFinite(max) ? max : undefined,
    sort: (one(sp.sort) as SortKey) ?? undefined,
    page: Number(one(sp.page) ?? 1) || 1,
  };
}

function pageList(current: number, total: number): (number | null)[] {
  const keep = new Set([1, total, current - 1, current, current + 1]);
  const out: (number | null)[] = [];
  for (let n = 1; n <= total; n++) {
    if (keep.has(n)) out.push(n);
    else if (out[out.length - 1] !== null) out.push(null);
  }
  return out;
}

export async function ShopView({
  searchParams,
  basePath,
  fixed = {},
  hideSchool = false,
}: {
  searchParams: ShopSearchParams;
  basePath: string;
  fixed?: { school?: string; onlyNew?: boolean };
  hideSchool?: boolean;
}) {
  const query = { ...parseShopParams(searchParams), ...fixed };
  const [result, schools] = await Promise.all([listProducts(query), schoolOptions()]);

  const pageHref = (page: number) => {
    const p = new URLSearchParams();
    for (const [k, v] of Object.entries(searchParams)) {
      const val = one(v);
      if (val && k !== "page") p.set(k, val);
    }
    if (page > 1) p.set("page", String(page));
    const qs = p.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };

  return (
    <div className="grid-cols-1 grid gap-10 lg:grid-cols-[17rem_1fr]">
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <Suspense>
          <ShopFilters schools={schools} hideSchool={hideSchool} />
        </Suspense>
      </aside>
      <div>
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <p className="text-sm text-ink-2">
            <strong className="text-ink">{result.total}</strong> {result.total === 1 ? "product" : "products"}
            {query.q && (
              <>
                {" "}
                for “<strong className="text-ink">{query.q}</strong>”
              </>
            )}
          </p>
          <Suspense>
            <SortSelect />
          </Suspense>
        </div>
        {result.items.length === 0 ? (
          <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-line px-6 py-20 text-center">
            <PackageSearch className="size-10 text-ink-3" />
            <h2 className="display mt-5 text-3xl">Nothing matches — yet.</h2>
            <p className="mt-2 max-w-sm text-ink-3">
              Try removing a filter, or tell your school to partner with us so we can stock their gear.
            </p>
            <Link href={basePath} className="btn btn-primary mt-6">
              Clear filters
            </Link>
          </div>
        ) : (
          <ProductGrid products={result.items} columns={3} />
        )}
        {result.pages > 1 && (
          <nav className="mt-16 flex items-center justify-center gap-2" aria-label="Pagination">
            {result.page > 1 && (
              <Link href={pageHref(result.page - 1)} className="grid size-11 place-items-center rounded-full border border-line hover:border-ink" aria-label="Previous page">
                <ChevronLeft className="size-4" />
              </Link>
            )}
            {pageList(result.page, result.pages).map((n, i) =>
              n === null ? (
                <span key={`gap-${i}`} className="px-1 text-ink-3">…</span>
              ) : (
              <Link
                key={n}
                href={pageHref(n)}
                aria-current={n === result.page ? "page" : undefined}
                className={`grid size-11 place-items-center rounded-full text-sm font-semibold ${
                  n === result.page ? "bg-ink text-paper" : "border border-line hover:border-ink"
                }`}
              >
                {n}
              </Link>
              ),
            )}
            {result.page < result.pages && (
              <Link href={pageHref(result.page + 1)} className="grid size-11 place-items-center rounded-full border border-line hover:border-ink" aria-label="Next page">
                <ChevronRight className="size-4" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
}
