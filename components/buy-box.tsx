"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Minus, Plus, Ruler, ShoppingBag, Star, Truck } from "lucide-react";
import { cart } from "@/lib/cart-store";
import { colorOf, SIZE_ORDER } from "@/lib/data";
import { naira } from "@/lib/format";
import { ProductArt } from "./product-art";

export type BuyProduct = {
  id: number;
  slug: string;
  name: string;
  art: string;
  label: string;
  price: number;
  compareAtPrice: number | null;
  colors: string[];
  sizes: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  isNew: boolean;
  school: { name: string; short: string; slug: string; primaryColor: string; secondaryColor: string; founded: number | null };
};

export function ProductExperience({ product: p, initialColor }: { product: BuyProduct; initialColor?: string }) {
  const [color, setColor] = useState(initialColor && p.colors.includes(initialColor) ? initialColor : p.colors[0]);
  const sizes = [...p.sizes].sort((a, b) => SIZE_ORDER.indexOf(a) - SIZE_ORDER.indexOf(b));
  const [size, setSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [error, setError] = useState(false);
  const [added, setAdded] = useState(false);
  const soldOut = p.stock === 0;
  const sale = p.compareAtPrice && p.compareAtPrice > p.price;
  const sub = p.school.founded ? `EST. ${p.school.founded}` : undefined;

  const add = () => {
    if (!size) {
      setError(true);
      return;
    }
    cart.add(
      {
        productId: p.id,
        slug: p.slug,
        name: p.name,
        schoolName: p.school.name,
        schoolShort: p.school.short,
        accent: p.school.secondaryColor,
        art: p.art,
        label: p.label,
        color,
        size,
        price: p.price,
      },
      qty,
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="grid-cols-1 grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
      {/* Gallery */}
      <div className="lg:sticky lg:top-28 lg:self-start">
        <div className="relative aspect-square overflow-hidden rounded-[2.25rem] bg-paper-2">
          <div
            aria-hidden
            className="absolute inset-[12%] rounded-full transition-colors duration-700"
            style={{ background: `${colorOf(p.school.secondaryColor).hex}40` }}
          />
          <ProductArt
            key={color}
            art={p.art}
            color={color}
            accent={p.school.secondaryColor}
            label={p.label}
            sub={sub}
            className="relative h-full w-full animate-rise p-[6%] [animation-duration:.6s]"
            title={`${p.school.short} ${p.name} in ${colorOf(color).name}`}
          />
          <span className="varsity absolute bottom-6 left-7 text-xs tracking-[0.3em] text-ink-3">{colorOf(color).name}</span>
        </div>
        <div className="mt-4 grid grid-cols-4 gap-3">
          {p.colors.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              aria-label={`View in ${colorOf(c).name}`}
              className={`aspect-square overflow-hidden rounded-2xl bg-paper-2 transition ${
                c === color ? "ring-2 ring-ink ring-offset-2 ring-offset-paper" : "opacity-70 hover:opacity-100"
              }`}
            >
              <ProductArt art={p.art} color={c} accent={p.school.secondaryColor} label={p.label} shadow={false} className="h-full w-full p-2" />
            </button>
          ))}
        </div>
      </div>

      {/* Details */}
      <div>
        <Link href={`/schools/${p.school.slug}`} className="eyebrow inline-flex items-center gap-2 text-oxblood-2 hover:underline">
          <span className="size-2.5 rounded-full" style={{ background: colorOf(p.school.primaryColor).hex }} />
          {p.school.name}
        </Link>
        <h1 className="display mt-4 text-[clamp(2.4rem,4.5vw,3.8rem)]">{p.name}</h1>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="flex items-baseline gap-3">
            <span className="display text-3xl">{naira(p.price)}</span>
            {sale && <span className="text-ink-3 line-through">{naira(p.compareAtPrice!)}</span>}
          </p>
          {sale && (
            <span className="eyebrow rounded-full bg-gold px-2.5 py-1 text-[0.6rem]">
              Save {naira(p.compareAtPrice! - p.price)}
            </span>
          )}
          <span className="flex items-center gap-1 text-sm text-ink-2">
            <Star className="size-4 fill-gold text-gold" /> {p.rating.toFixed(1)}
            <span className="text-ink-3">· {p.reviewCount} reviews</span>
          </span>
        </div>

        <div className="mt-9">
          <p className="text-sm font-semibold">
            Colour: <span className="font-normal text-ink-2">{colorOf(color).name}</span>
          </p>
          <div className="mt-3 flex gap-2.5" role="radiogroup" aria-label="Colour">
            {p.colors.map((c) => (
              <button
                key={c}
                type="button"
                role="radio"
                aria-checked={c === color}
                aria-label={colorOf(c).name}
                onClick={() => setColor(c)}
                className={`grid size-11 place-items-center rounded-full border-2 transition-transform hover:scale-105 ${
                  c === color ? "border-ink" : "border-transparent"
                }`}
              >
                <span className="size-8 rounded-full shadow-[inset_0_0_0_1px_rgba(0,0,0,.12)]" style={{ background: colorOf(c).hex }} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold">
              Size: <span className="font-normal text-ink-2">{size ?? "Select a size"}</span>
            </p>
            <Link href="/size-guide" className="flex items-center gap-1.5 text-sm text-ink-2 underline underline-offset-4 hover:text-ink">
              <Ruler className="size-4" /> Size guide
            </Link>
          </div>
          <div className={`mt-3 grid gap-2 ${sizes.length === 1 ? "grid-cols-2" : "grid-cols-3 sm:grid-cols-6"}`} role="radiogroup" aria-label="Size">
            {sizes.map((s) => (
              <button
                key={s}
                type="button"
                role="radio"
                aria-checked={s === size}
                onClick={() => {
                  setSize(s);
                  setError(false);
                }}
                className={`h-12 rounded-2xl border-[1.5px] text-sm font-semibold transition-colors ${
                  s === size ? "border-ink bg-ink text-paper" : error ? "border-crimson/60" : "border-line hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          {error && (
            <p className="mt-2 text-sm text-crimson" role="alert">
              Please choose a size first.
            </p>
          )}
        </div>

        <div className="mt-8 flex gap-3">
          <div className="flex h-14 items-center rounded-full border-[1.5px] border-line">
            <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} className="grid size-12 place-items-center" aria-label="Decrease quantity">
              <Minus className="size-4" />
            </button>
            <span className="w-8 text-center font-semibold tabular-nums" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty((q) => Math.min(Math.min(10, p.stock), q + 1))}
              className="grid size-12 place-items-center"
              aria-label="Increase quantity"
            >
              <Plus className="size-4" />
            </button>
          </div>
          <button type="button" onClick={add} disabled={soldOut} className="btn btn-primary h-14 flex-1 text-base">
            {soldOut ? (
              "Sold out"
            ) : added ? (
              <>
                <Check className="size-5" /> Added to bag
              </>
            ) : (
              <>
                <ShoppingBag className="size-5" /> Add to bag · {naira(p.price * qty)}
              </>
            )}
          </button>
        </div>
        <p className={`mt-3 text-sm ${p.stock <= 15 ? "text-crimson" : "text-forest"}`}>
          {soldOut ? "Restocking soon — join the newsletter for an alert." : p.stock <= 15 ? `Only ${p.stock} left in stock` : "In stock, ships from Lagos"}
        </p>

        <div className="grid-cols-1 mt-8 grid gap-3 rounded-3xl bg-paper-2/70 p-5 text-sm sm:grid-cols-2">
          <p className="flex gap-3">
            <Truck className="mt-0.5 size-5 shrink-0 text-oxblood" />
            <span>
              <strong className="block">Free campus pickup</strong>
              <span className="text-ink-3">Collect at {p.school.short} every Friday</span>
            </span>
          </p>
          <p className="flex gap-3">
            <Check className="mt-0.5 size-5 shrink-0 text-oxblood" />
            <span>
              <strong className="block">14-day returns</strong>
              <span className="text-ink-3">Unworn items, any reason</span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
