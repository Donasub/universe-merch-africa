"use client";

import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { cart, useCart, type CartItem } from "@/lib/cart-store";
import { colorOf, FREE_STANDARD_THRESHOLD } from "@/lib/data";
import { naira } from "@/lib/format";
import { ProductArt } from "./product-art";

export function CartDrawer() {
  const { items, open, subtotal, count } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && cart.close();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const remaining = Math.max(0, FREE_STANDARD_THRESHOLD - subtotal);
  const progress = Math.min(100, (subtotal / FREE_STANDARD_THRESHOLD) * 100);

  return (
    <div className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        className={`absolute inset-0 bg-ink/40 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => cart.close()}
      />
      <aside
        role="dialog"
        aria-label="Shopping bag"
        className={`absolute inset-y-0 right-0 flex w-[min(30rem,100%)] flex-col bg-paper shadow-2xl transition-transform duration-500 ease-[var(--ease-out-quart)] ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-line px-6 py-5">
          <div>
            <p className="eyebrow text-ink-3">Your bag</p>
            <h2 className="display text-3xl">
              {count} {count === 1 ? "piece" : "pieces"}
            </h2>
          </div>
          <button onClick={() => cart.close()} className="grid size-11 place-items-center rounded-full hover:bg-paper-2" aria-label="Close bag">
            <X className="size-5" />
          </button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-5 px-10 text-center">
            <div className="grid size-20 place-items-center rounded-full bg-paper-2">
              <ShoppingBag className="size-8 text-ink-3" />
            </div>
            <div>
              <p className="display text-2xl">Your bag is empty</p>
              <p className="mt-2 text-sm text-ink-3">Find your school and pick something worth repping.</p>
            </div>
            <Link href="/schools" onClick={() => cart.close()} className="btn btn-primary">
              Find your school
            </Link>
          </div>
        ) : (
          <>
            <div className="border-b border-line px-6 py-4">
              <p className="text-sm text-ink-2">
                {remaining > 0 ? (
                  <>
                    You&apos;re <strong className="text-ink">{naira(remaining)}</strong> away from free doorstep delivery.
                  </>
                ) : (
                  <strong className="text-forest">You&apos;ve unlocked free doorstep delivery.</strong>
                )}
              </p>
              <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-paper-3">
                <div className="kente-fine h-full rounded-full transition-[width] duration-700" style={{ width: `${progress}%` }} />
              </div>
            </div>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map((item) => (
                <CartLine key={item.key} item={item} />
              ))}
            </ul>
            <div className="border-t border-line bg-paper-2/60 px-6 py-5">
              <div className="flex items-baseline justify-between">
                <span className="text-ink-2">Subtotal</span>
                <span className="display text-3xl">{naira(subtotal)}</span>
              </div>
              <p className="mt-1 text-xs text-ink-3">Delivery is calculated at checkout. Campus pickup is always free.</p>
              <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
                <Link href="/cart" onClick={() => cart.close()} className="btn btn-ghost">
                  View bag
                </Link>
                <Link href="/checkout" onClick={() => cart.close()} className="btn btn-gold">
                  Checkout · {naira(subtotal)}
                </Link>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export function CartLine({ item, large = false }: { item: CartItem; large?: boolean }) {
  return (
    <li className="flex gap-4 py-5">
      <Link
        href={`/products/${item.slug}`}
        onClick={() => cart.close()}
        className={`shrink-0 overflow-hidden rounded-2xl bg-paper-2 ${large ? "w-32" : "w-24"}`}
      >
        <ProductArt art={item.art} color={item.color} accent={item.accent} label={item.label} shadow={false} className="h-full w-full p-1.5" />
      </Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="eyebrow truncate text-[0.62rem] text-oxblood-2">{item.schoolShort}</p>
            <Link href={`/products/${item.slug}`} onClick={() => cart.close()} className="font-semibold leading-tight hover:underline">
              {item.name}
            </Link>
            <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-3">
              <span className="inline-block size-3 rounded-full border border-line" style={{ background: colorOf(item.color).hex }} />
              {colorOf(item.color).name} · {item.size}
            </p>
          </div>
          <p className="font-semibold tabular-nums">{naira(item.price * item.quantity)}</p>
        </div>
        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="flex items-center rounded-full border border-line">
            <button
              onClick={() => cart.setQuantity(item.key, item.quantity - 1)}
              className="grid size-9 place-items-center rounded-full hover:bg-paper-2"
              aria-label="Decrease quantity"
            >
              <Minus className="size-3.5" />
            </button>
            <span className="w-7 text-center text-sm font-semibold tabular-nums">{item.quantity}</span>
            <button
              onClick={() => cart.setQuantity(item.key, item.quantity + 1)}
              disabled={item.quantity >= 10}
              className="grid size-9 place-items-center rounded-full hover:bg-paper-2 disabled:opacity-30"
              aria-label="Increase quantity"
            >
              <Plus className="size-3.5" />
            </button>
          </div>
          <button
            onClick={() => cart.remove(item.key)}
            className="flex items-center gap-1 text-xs text-ink-3 hover:text-crimson"
          >
            <Trash2 className="size-3.5" /> Remove
          </button>
        </div>
      </div>
    </li>
  );
}
