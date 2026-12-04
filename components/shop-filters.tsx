"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { SlidersHorizontal, X } from "lucide-react";
import { CATEGORIES } from "@/lib/data";

type SchoolOpt = { slug: string; name: string; tier: string };

const PRICES = [
  { id: "", label: "Any price" },
  { id: "0-10000", label: "Under ₦10,000" },
  { id: "10000-20000", label: "₦10,000 – ₦20,000" },
  { id: "20000-", label: "₦20,000 +" },
];

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

export const SORTS = [
  { id: "featured", label: "Featured" },
  { id: "new", label: "Newest" },
  { id: "popular", label: "Best selling" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
];

export function useParamUpdater() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, start] = useTransition();
  const update = (patch: Record<string, string | null>) => {
    const next = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(patch)) {
      if (v) next.set(k, v);
      else next.delete(k);
    }
    next.delete("page");
    const qs = next.toString();
    start(() => router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false }));
  };
  return { params, update, pending };
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`rounded-full border px-3.5 py-1.5 text-sm transition-colors ${
        active ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
      }`}
    >
      {children}
    </button>
  );
}

export function ShopFilters({ schools, hideSchool = false }: { schools: SchoolOpt[]; hideSchool?: boolean }) {
  const { params, update, pending } = useParamUpdater();
  const category = params.get("category") ?? "";
  const tier = params.get("tier") ?? "";
  const size = params.get("size") ?? "";
  const price = params.get("price") ?? "";
  const school = params.get("school") ?? "";
  const activeCount = [category, tier, size, price, hideSchool ? "" : school, params.get("q") ?? ""].filter(Boolean).length;

  const body = (
    <div className={`space-y-8 transition-opacity ${pending ? "opacity-60" : ""}`}>
      {!hideSchool && (
        <fieldset>
          <legend className="eyebrow mb-3 text-ink-3">School type</legend>
          <div className="flex flex-wrap gap-2">
            <Chip active={!tier} onClick={() => update({ tier: null })}>
              All
            </Chip>
            <Chip active={tier === "university"} onClick={() => update({ tier: "university", school: null })}>
              Universities
            </Chip>
            <Chip active={tier === "high_school"} onClick={() => update({ tier: "high_school", school: null })}>
              High schools
            </Chip>
          </div>
        </fieldset>
      )}
      {!hideSchool && (
        <div>
          <label htmlFor="school-filter" className="eyebrow mb-3 block text-ink-3">
            School
          </label>
          <select
            id="school-filter"
            value={school}
            onChange={(e) => update({ school: e.target.value || null })}
            className="field appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2212%22 height=%2212%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%231d1512%22 stroke-width=%222.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-10"
          >
            <option value="">All schools</option>
            {schools
              .filter((s) => !tier || s.tier === tier)
              .map((s) => (
                <option key={s.slug} value={s.slug}>
                  {s.name}
                </option>
              ))}
          </select>
        </div>
      )}
      <fieldset>
        <legend className="eyebrow mb-3 text-ink-3">Category</legend>
        <div className="flex flex-wrap gap-2">
          <Chip active={!category} onClick={() => update({ category: null })}>
            Everything
          </Chip>
          {CATEGORIES.map((c) => (
            <Chip key={c.slug} active={category === c.slug} onClick={() => update({ category: c.slug })}>
              {c.name}
            </Chip>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="eyebrow mb-3 text-ink-3">Size</legend>
        <div className="grid grid-cols-6 gap-1.5">
          {SIZES.map((s) => (
            <button
              key={s}
              type="button"
              aria-pressed={size === s}
              onClick={() => update({ size: size === s ? null : s })}
              className={`h-10 rounded-xl border text-sm font-medium transition-colors ${
                size === s ? "border-ink bg-ink text-paper" : "border-line hover:border-ink"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="eyebrow mb-3 text-ink-3">Price</legend>
        <div className="space-y-1">
          {PRICES.map((p) => (
            <label key={p.id} className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 hover:bg-paper-2">
              <input
                type="radio"
                name="price"
                checked={price === p.id}
                onChange={() => update({ price: p.id || null })}
                className="size-4 accent-[var(--color-oxblood)]"
              />
              <span className="text-sm">{p.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      {activeCount > 0 && (
        <button
          type="button"
          onClick={() =>
            update({ category: null, tier: null, size: null, price: null, q: null, ...(hideSchool ? {} : { school: null }) })
          }
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-crimson"
        >
          <X className="size-4" /> Clear all filters
        </button>
      )}
    </div>
  );

  return (
    <>
      <details className="group rounded-3xl border border-line bg-white/40 lg:hidden">
        <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 font-semibold">
          <span className="flex items-center gap-2">
            <SlidersHorizontal className="size-4" /> Filters
            {activeCount > 0 && <span className="rounded-full bg-gold px-2 text-xs">{activeCount}</span>}
          </span>
          <span className="text-sm text-ink-3 group-open:hidden">Show</span>
          <span className="hidden text-sm text-ink-3 group-open:inline">Hide</span>
        </summary>
        <div className="border-t border-line p-5">{body}</div>
      </details>
      <div className="hidden lg:block">{body}</div>
    </>
  );
}

export function SortSelect() {
  const { params, update } = useParamUpdater();
  return (
    <label className="flex items-center gap-2 text-sm">
      <span className="text-ink-3">Sort</span>
      <select
        value={params.get("sort") ?? "featured"}
        onChange={(e) => update({ sort: e.target.value === "featured" ? null : e.target.value })}
        className="rounded-full border border-line bg-transparent px-3 py-2 font-medium outline-none focus:border-ink"
      >
        {SORTS.map((s) => (
          <option key={s.id} value={s.id}>
            {s.label}
          </option>
        ))}
      </select>
    </label>
  );
}
