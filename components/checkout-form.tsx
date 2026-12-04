"use client";

import Link from "next/link";
import { useActionState, useMemo, useState } from "react";
import { ArrowLeft, Building2, Lock, MapPin, Truck, Zap } from "lucide-react";
import { placeOrder } from "@/app/(store)/checkout/actions";
import { useCart } from "@/lib/cart-store";
import { colorOf, DELIVERY_OPTIONS, deliveryFee, FREE_STANDARD_THRESHOLD, NIGERIAN_STATES, type DeliveryId } from "@/lib/data";
import { naira } from "@/lib/format";
import { ProductArt } from "./product-art";

type SchoolOpt = { slug: string; name: string; short: string };

const ICONS = { pickup: Building2, standard: Truck, express: Zap } as const;

function Field({
  label,
  name,
  error,
  className = "",
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { label: string; name: string; error?: string }) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label}
      </label>
      <input id={name} name={name} aria-invalid={!!error} aria-describedby={error ? `${name}-err` : undefined} className="field" {...props} />
      {error && (
        <p id={`${name}-err`} className="mt-1.5 text-xs text-crimson">
          {error}
        </p>
      )}
    </div>
  );
}

export function CheckoutForm({ schools, paystack }: { schools: SchoolOpt[]; paystack: boolean }) {
  const { items, subtotal, count } = useCart();
  const [state, action, pending] = useActionState(placeOrder, null);
  const [method, setMethod] = useState<DeliveryId>("pickup");
  const fee = deliveryFee(method, subtotal);
  const err = state?.fields ?? {};
  const v = state?.values ?? {};

  // Default the pickup campus to the school most represented in the bag.
  const defaultPickup = useMemo(() => {
    const tally = new Map<string, number>();
    for (const i of items) tally.set(i.schoolName, (tally.get(i.schoolName) ?? 0) + i.quantity);
    const top = [...tally.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
    return schools.find((s) => s.name === top)?.slug ?? "";
  }, [items, schools]);

  const lines = JSON.stringify(items.map((i) => ({ productId: i.productId, color: i.color, size: i.size, quantity: i.quantity })));

  if (count === 0) {
    return (
      <div className="mx-auto max-w-md py-24 text-center">
        <h1 className="display text-5xl">Your bag is empty.</h1>
        <p className="mt-4 text-ink-2">Add something from your school&apos;s store and come back.</p>
        <Link href="/schools" className="btn btn-primary mt-8">
          Find your school
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="grid-cols-1 grid gap-12 lg:grid-cols-[1fr_26rem]" noValidate>
      <input type="hidden" name="lines" value={lines} />
      <div className="space-y-12">
        <div>
          <Link href="/cart" className="inline-flex items-center gap-2 text-sm text-ink-3 hover:text-ink">
            <ArrowLeft className="size-4" /> Back to bag
          </Link>
          <h1 className="display mt-4 text-[clamp(2.6rem,5vw,4rem)]">Checkout</h1>
        </div>

        {state?.error && (
          <div role="alert" className="rounded-2xl border border-crimson/30 bg-crimson/5 px-5 py-4 text-sm text-crimson">
            {state.error}
          </div>
        )}

        <section>
          <h2 className="flex items-center gap-3 text-lg font-semibold">
            <span className="varsity grid size-8 place-items-center rounded-full bg-ink text-xs text-paper">1</span> Contact
          </h2>
          <div className="grid-cols-1 mt-5 grid gap-4 sm:grid-cols-2">
            <Field label="Full name" name="name" defaultValue={v.name} autoComplete="name" required error={err.name} className="sm:col-span-2" />
            <Field label="Email" name="email" defaultValue={v.email} type="email" autoComplete="email" required error={err.email} />
            <Field label="Phone" name="phone" defaultValue={v.phone} type="tel" autoComplete="tel" placeholder="0803 123 4567" required error={err.phone} />
          </div>
          <p className="mt-3 text-xs text-ink-3">We&apos;ll only use these to contact you about this order.</p>
        </section>

        <section>
          <h2 className="flex items-center gap-3 text-lg font-semibold">
            <span className="varsity grid size-8 place-items-center rounded-full bg-ink text-xs text-paper">2</span> Delivery
          </h2>
          <div className="grid-cols-1 mt-5 grid gap-3 sm:grid-cols-3" role="radiogroup">
            {DELIVERY_OPTIONS.map((o) => {
              const Icon = ICONS[o.id];
              const f = deliveryFee(o.id, subtotal);
              return (
                <label
                  key={o.id}
                  className={`relative flex cursor-pointer flex-col rounded-2xl border-[1.5px] p-4 transition-colors ${
                    method === o.id ? "border-ink bg-white/70" : "border-line hover:border-ink/40"
                  }`}
                >
                  <input type="radio" name="deliveryMethod" value={o.id} checked={method === o.id} onChange={() => setMethod(o.id)} className="sr-only" />
                  <Icon className="size-5 text-oxblood" />
                  <span className="mt-3 font-semibold">{o.name}</span>
                  <span className="mt-1 text-xs text-ink-3">{o.eta}</span>
                  <span className="mt-3 text-sm font-semibold">{f === 0 ? "Free" : naira(f)}</span>
                  {method === o.id && <span className="absolute right-4 top-4 size-2.5 rounded-full bg-gold ring-4 ring-gold/25" />}
                </label>
              );
            })}
          </div>

          {method === "pickup" ? (
            <div className="mt-5">
              <label htmlFor="pickupSchool" className="label">
                Pickup campus
              </label>
              <select
                id="pickupSchool"
                name="pickupSchool"
                defaultValue={v.pickupSchool || defaultPickup}
                key={`${defaultPickup}-${v.pickupSchool ?? ""}`}
                aria-invalid={!!err.pickupSchool}
                className="field"
              >
                <option value="">Choose your campus…</option>
                {schools.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name}
                  </option>
                ))}
              </select>
              {err.pickupSchool && <p className="mt-1.5 text-xs text-crimson">{err.pickupSchool}</p>}
              <p className="mt-3 flex items-start gap-2 rounded-2xl bg-paper-2 px-4 py-3 text-sm text-ink-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-oxblood" />
                Batch drops arrive on campus every Friday, 12–5pm. We&apos;ll text you the exact pickup point and a
                collection code.
              </p>
            </div>
          ) : (
            <div className="grid-cols-1 mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Street address" name="address" defaultValue={v.address} autoComplete="street-address" placeholder="Hall, room, or house address" error={err.address} className="sm:col-span-2" />
              <Field label="City / town" name="city" defaultValue={v.city} autoComplete="address-level2" error={err.city} />
              <div>
                <label htmlFor="state" className="label">
                  State
                </label>
                <select id="state" name="state" defaultValue={v.state ?? ""} key={v.state ?? ""} aria-invalid={!!err.state} className="field">
                  <option value="">Choose state…</option>
                  {NIGERIAN_STATES.map((s) => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
                {err.state && <p className="mt-1.5 text-xs text-crimson">{err.state}</p>}
              </div>
              {method === "standard" && subtotal < FREE_STANDARD_THRESHOLD && (
                <p className="text-xs text-ink-3 sm:col-span-2">
                  Add {naira(FREE_STANDARD_THRESHOLD - subtotal)} more for free doorstep delivery.
                </p>
              )}
            </div>
          )}
          <div className="mt-4">
            <label htmlFor="notes" className="label">
              Order notes <span className="font-normal text-ink-3">(optional)</span>
            </label>
            <textarea id="notes" name="notes" defaultValue={v.notes} rows={2} className="field !min-h-0" placeholder="Anything we should know?" />
          </div>
        </section>

        <section>
          <h2 className="flex items-center gap-3 text-lg font-semibold">
            <span className="varsity grid size-8 place-items-center rounded-full bg-ink text-xs text-paper">3</span> Payment
          </h2>
          <div className="mt-5 rounded-2xl border border-line bg-white/50 p-5">
            <p className="flex items-center gap-2 font-semibold">
              <Lock className="size-4 text-forest" /> Pay securely with Paystack
            </p>
            <p className="mt-1.5 text-sm text-ink-2">
              Card, bank transfer or USSD. You&apos;ll be taken to Paystack&apos;s secure page to complete payment.
            </p>
            {!paystack && (
              <p className="mt-3 rounded-xl bg-gold/20 px-3 py-2 text-xs text-ink-2">
                <strong>Demo mode:</strong> no Paystack key is configured, so you&apos;ll confirm a simulated payment — no
                money will be charged.
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Summary */}
      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="rounded-[2rem] bg-paper-2/80 p-6">
          <h2 className="eyebrow text-ink-3">Order summary</h2>
          <ul className="mt-5 max-h-80 space-y-4 overflow-y-auto pr-1">
            {items.map((i) => (
              <li key={i.key} className="flex items-center gap-3">
                <span className="relative w-16 shrink-0 rounded-xl bg-paper">
                  <ProductArt art={i.art} color={i.color} accent={i.accent} label={i.label} shadow={false} className="w-full p-1" />
                  <span className="absolute -right-1.5 -top-1.5 grid size-5 place-items-center rounded-full bg-ink text-[0.65rem] font-bold text-paper">
                    {i.quantity}
                  </span>
                </span>
                <span className="min-w-0 flex-1 text-sm">
                  <span className="block truncate font-semibold">{i.name}</span>
                  <span className="text-xs text-ink-3">
                    {i.schoolShort} · {colorOf(i.color).name} · {i.size}
                  </span>
                </span>
                <span className="text-sm font-semibold tabular-nums">{naira(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-6 space-y-2.5 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-2">Subtotal</dt>
              <dd className="tabular-nums">{naira(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-2">Delivery</dt>
              <dd className="tabular-nums">{fee === 0 ? "Free" : naira(fee)}</dd>
            </div>
            <div className="flex items-baseline justify-between border-t border-line pt-4">
              <dt className="font-semibold">Total</dt>
              <dd className="display text-3xl tabular-nums">{naira(subtotal + fee)}</dd>
            </div>
            <p className="text-xs text-ink-3">VAT included. Final prices confirmed on the server.</p>
          </dl>
          <button disabled={pending} className="btn btn-gold mt-6 h-14 w-full text-base">
            {pending ? "Starting secure payment…" : `Pay ${naira(subtotal + fee)}`}
          </button>
          <p className="mt-3 text-center text-xs text-ink-3">
            By placing your order you agree to our{" "}
            <Link href="/terms" className="underline">
              terms
            </Link>
            .
          </p>
        </div>
      </aside>
    </form>
  );
}
