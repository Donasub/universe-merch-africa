import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, SectionHeading } from "@/components/section-heading";
import { DELIVERY_OPTIONS } from "@/lib/data";
import { naira } from "@/lib/format";

export const metadata: Metadata = { title: "Shipping & returns" };

const RETURN_STEPS = [
  ["Start your return", "Reply to your order confirmation email or use the contact form with your order number. We'll reply within one working day."],
  ["Pack it properly", "Unworn, unwashed, tags attached. Reuse our packaging if you have it — any clean packaging works."],
  ["Drop it off", "Return it at your Friday campus pickup point for free, or we'll arrange a courier collection."],
  ["Refund or swap", "Once received, QA takes 24 hours. Refunds land in 3–5 working days; swaps ship as soon as your size is in stock."],
];

export default function ShippingPage() {
  return (
    <>
      <PageHero
        eyebrow="Help · Shipping & returns"
        title={<>Shipping, returns and <span className="display-italic text-oxblood-2">honest promises.</span></>}
        intro="Every order is picked, packed and dispatched from our Lagos facility. Times below are working days from dispatch."
      />
      <section className="mx-auto max-w-[1400px] px-5 lg:px-8">
        <div className="grid-cols-1 grid gap-4 md:grid-cols-3">
          {DELIVERY_OPTIONS.map((o) => (
            <div key={o.id} className="rounded-[2rem] border border-line bg-white/40 p-8">
              <p className="eyebrow text-oxblood-2">{o.name}</p>
              <p className="display mt-4 text-5xl">{o.fee === 0 ? "Free" : naira(o.fee)}</p>
              <p className="mt-3 text-ink-2">{o.eta}</p>
              {o.id === "standard" && <p className="mt-1 text-sm text-ink-3">Free on orders over ₦60,000.</p>}
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-ink-3">
          Your order page updates as soon as your parcel leaves our facility. You can also{" "}
          <Link href="/track" className="underline underline-offset-4">track your order here</Link>.
        </p>
      </section>
      <section className="mx-auto max-w-[1400px] px-5 pt-24 lg:px-8">
        <SectionHeading eyebrow="Returns & exchanges" title={<>14 days, <span className="display-italic text-oxblood-2">no drama.</span></>} />
        <p className="mt-6 max-w-2xl text-lg text-ink-2">
          Didn&apos;t fit right? Colour not what you expected? Send it back within 14 days of delivery for a refund to your
          original payment method or a swap for the right size. Returns are free for all orders within Nigeria.
        </p>
        <ol className="grid-cols-1 mt-12 grid gap-6 md:grid-cols-4">
          {RETURN_STEPS.map(([t, b], i) => (
            <li key={t} className="border-t-2 border-ink pt-6">
              <span className="varsity text-sm text-oxblood-2">0{i + 1}</span>
              <h3 className="display mt-3 text-2xl">{t}</h3>
              <p className="mt-2 text-ink-2">{b}</p>
            </li>
          ))}
        </ol>
        <div className="grid-cols-1 mt-12 grid gap-4 md:grid-cols-2">
          <div className="rounded-[2rem] bg-paper-2 p-7">
            <h3 className="font-semibold">We&apos;ll take it back if:</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
              <li>It&apos;s within 14 days of delivery</li>
              <li>It&apos;s unworn, unwashed, with original tags attached</li>
              <li>There are no deodorant or perfume marks</li>
              <li>You have your order number or checkout email</li>
            </ul>
          </div>
          <div className="rounded-[2rem] border border-line p-7">
            <h3 className="font-semibold">We can&apos;t take back:</h3>
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-ink-2">
              <li>Custom-printed or personalised pieces (names, numbers)</li>
              <li>Final-sale items, marked clearly at checkout</li>
              <li>Anything that&apos;s been worn, washed or altered</li>
            </ul>
          </div>
        </div>
        <p className="mt-6 text-sm text-ink-2">
          <strong className="text-ink">Arrived damaged or wrong?</strong> Send us photos within 48 hours of delivery and
          we&apos;ll reship a replacement at no cost.
        </p>
      </section>
    </>
  );
}
