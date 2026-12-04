"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { FREE_STANDARD_THRESHOLD } from "@/lib/data";
import { naira } from "@/lib/format";
import { CartLine } from "./cart-drawer";

export function CartPageView() {
  const { items, subtotal, count } = useCart();
  if (count === 0) {
    return (
      <div className="mx-auto max-w-md py-20 text-center">
        <h1 className="display text-5xl">Your bag is empty.</h1>
        <p className="mt-4 text-ink-2">Pick your campus and find something worth repping.</p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/schools" className="btn btn-primary">Find your school</Link>
          <Link href="/shop" className="btn btn-ghost">Shop all</Link>
        </div>
      </div>
    );
  }
  return (
    <div className="grid-cols-1 grid gap-12 lg:grid-cols-[1fr_24rem]">
      <div>
        <h1 className="display text-[clamp(2.6rem,5vw,4rem)]">Your bag</h1>
        <p className="mt-2 text-ink-3">{count} {count === 1 ? "piece" : "pieces"}</p>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {items.map((i) => (
            <CartLine key={i.key} item={i} large />
          ))}
        </ul>
        <Link href="/shop" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold underline underline-offset-4">
          Continue shopping
        </Link>
      </div>
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[2rem] bg-paper-2/80 p-6">
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-2">Subtotal</dt>
              <dd className="font-semibold tabular-nums">{naira(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-2">Campus pickup</dt>
              <dd className="font-semibold text-forest">Free</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-2">Doorstep delivery</dt>
              <dd className="tabular-nums">{subtotal >= FREE_STANDARD_THRESHOLD ? "Free" : naira(2500)}</dd>
            </div>
          </dl>
          <div className="mt-5 flex items-baseline justify-between border-t border-line pt-5">
            <span className="font-semibold">Estimated total</span>
            <span className="display text-3xl">{naira(subtotal)}</span>
          </div>
          <Link href="/checkout" className="btn btn-gold mt-6 h-14 w-full text-base">
            Checkout <ArrowRight className="size-4" />
          </Link>
          <p className="mt-4 text-center text-xs text-ink-3">Card · Bank transfer · USSD — secured by Paystack</p>
        </div>
      </aside>
    </div>
  );
}
