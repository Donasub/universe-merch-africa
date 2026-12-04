"use client";

import Link from "next/link";
import { useState } from "react";
import { Star } from "lucide-react";
import { colorOf } from "@/lib/data";
import { naira } from "@/lib/format";
import { ProductArt } from "./product-art";

export type CardProduct = {
  slug: string;
  name: string;
  art: string;
  label: string;
  price: number;
  compareAtPrice: number | null;
  colors: string[];
  rating: number;
  reviewCount: number;
  isNew: boolean;
  stock: number;
  school: { name: string; short: string; secondaryColor: string; founded: number | null };
};

export function ProductCard({ product: p, priority = false }: { product: CardProduct; priority?: boolean }) {
  const [color, setColor] = useState(p.colors[0]);
  const sale = p.compareAtPrice && p.compareAtPrice > p.price;
  const low = p.stock > 0 && p.stock <= 15;
  return (
    <article className="group relative">
      <Link href={`/products/${p.slug}?color=${color}`} className="block" prefetch={priority ? true : undefined}>
        <div className="card-lift relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-paper-2">
          <div
            aria-hidden
            className="absolute inset-x-8 top-10 bottom-16 rounded-t-full opacity-60 transition-transform duration-700 group-hover:scale-105"
            style={{ background: `radial-gradient(circle at 50% 40%, ${colorOf(p.school.secondaryColor).hex}55, transparent 70%)` }}
          />
          <ProductArt
            art={p.art}
            color={color}
            accent={p.school.secondaryColor}
            label={p.label}
            sub={p.school.founded ? `EST. ${p.school.founded}` : undefined}
            className="relative h-full w-full p-5 transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:scale-[1.04] group-hover:-rotate-1"
            title={`${p.school.short} ${p.name} in ${colorOf(color).name}`}
          />
          <div className="absolute left-4 top-4 flex flex-wrap gap-1.5">
            {p.isNew && <span className="eyebrow rounded-full bg-ink px-2.5 py-1 text-[0.6rem] text-paper">New</span>}
            {sale && (
              <span className="eyebrow rounded-full bg-gold px-2.5 py-1 text-[0.6rem] text-ink">
                −{Math.round((1 - p.price / p.compareAtPrice!) * 100)}%
              </span>
            )}
            {p.stock === 0 && <span className="eyebrow rounded-full bg-paper px-2.5 py-1 text-[0.6rem] text-ink-3">Sold out</span>}
            {low && <span className="eyebrow rounded-full bg-crimson px-2.5 py-1 text-[0.6rem] text-paper">Low stock</span>}
          </div>
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="eyebrow truncate text-[0.62rem] text-oxblood-2">{p.school.name}</p>
          <h3 className="mt-1 truncate font-semibold">
            <Link href={`/products/${p.slug}?color=${color}`} className="hover:underline">
              {p.name}
            </Link>
          </h3>
          <p className="mt-1 flex items-center gap-1 text-xs text-ink-3">
            <Star className="size-3 fill-gold text-gold" /> {p.rating.toFixed(1)}
            <span className="opacity-60">({p.reviewCount})</span>
          </p>
        </div>
        <div className="text-right">
          <p className="font-semibold tabular-nums">{naira(p.price)}</p>
          {sale && <p className="text-xs text-ink-3 line-through tabular-nums">{naira(p.compareAtPrice!)}</p>}
        </div>
      </div>
      <div className="mt-3 flex gap-1.5 px-1" role="radiogroup" aria-label="Preview colour">
        {p.colors.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={c === color}
            aria-label={colorOf(c).name}
            onMouseEnter={() => setColor(c)}
            onFocus={() => setColor(c)}
            onClick={() => setColor(c)}
            className={`size-5 rounded-full border-2 transition-transform hover:scale-110 ${
              c === color ? "border-ink ring-2 ring-paper ring-inset" : "border-paper shadow-[0_0_0_1px_var(--color-line)]"
            }`}
            style={{ background: colorOf(c).hex }}
          />
        ))}
      </div>
    </article>
  );
}
