import type { Metadata } from "next";
import Link from "next/link";
import { Building2, Truck, Zap } from "lucide-react";
import { PageHero, SectionHeading } from "@/components/section-heading";
import { ProductArt } from "@/components/product-art";
import { DELIVERY_OPTIONS } from "@/lib/data";
import { naira } from "@/lib/format";

export const metadata: Metadata = { title: "How it works" };

const STEPS = [
  {
    title: "Pick your campus.",
    body: "Choose from our partner network of universities and secondary schools across Nigeria. Each school has its own storefront — your crest, your colours, your wordmark on every product.",
    tag: "Universities · High schools",
    art: { art: "tee", color: "forest", accent: "mustard", label: "UI" },
  },
  {
    title: "Browse the drop.",
    body: "Hoodies, tees, caps, letterman jackets and totes — designed in-house around your school's identity. Filter by category, size or price. Every item is officially licensed.",
    tag: "5 categories · XS to XXL",
    art: { art: "hoodie", color: "navy", accent: "mustard", label: "UNN '26" },
  },
  {
    title: "Choose size & colour.",
    body: "Every item comes in at least three colourways, anchored by your school's primary colour. Not sure about fit? Our size guide is cut for real bodies.",
    tag: "Multiple colourways · Full size guide",
    art: { art: "bucket", color: "mustard", accent: "navy", label: "OAU" },
  },
  {
    title: "Pay & get it delivered.",
    body: "Pay by card, bank transfer or USSD through Paystack. Collect free on campus every Friday, or choose doorstep or express delivery. Track every step online.",
    tag: "Pickup · Doorstep · Express",
    art: { art: "tote", color: "cream", accent: "oxblood", label: "UNILAG" },
  },
];

const ICONS = { pickup: Building2, standard: Truck, express: Zap } as const;

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="The Universe Merch process"
        title={
          <>
            Campus merch, <span className="display-italic text-oxblood-2">properly done.</span>
          </>
        }
        intro="Every crest, every colour, every size — officially licensed through your school and shipped from Lagos with care."
      />
      <section className="mx-auto max-w-[1400px] space-y-6 px-5 lg:px-8">
        {STEPS.map((s, i) => (
          <article
            key={s.title}
            className={`grid-cols-1 grid items-center gap-8 overflow-hidden rounded-[2.5rem] p-8 md:grid-cols-2 md:p-12 ${i % 2 ? "bg-paper-2" : "bg-white/50 ring-1 ring-line"}`}
          >
            <div className={i % 2 ? "md:order-2" : ""}>
              <span className="varsity text-7xl text-gold">0{i + 1}</span>
              <h2 className="display mt-4 text-[clamp(2.2rem,4vw,3.4rem)]">{s.title}</h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-ink-2">{s.body}</p>
              <p className="eyebrow mt-6 text-oxblood-2">{s.tag}</p>
            </div>
            <ProductArt {...s.art} className="mx-auto w-full max-w-xs" />
          </article>
        ))}
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pt-28 lg:px-8">
        <SectionHeading eyebrow="Getting your order" title="Three ways to receive." />
        <div className="grid-cols-1 mt-12 grid gap-4 md:grid-cols-3">
          {DELIVERY_OPTIONS.map((o) => {
            const Icon = ICONS[o.id];
            return (
              <div key={o.id} className="rounded-[2rem] border border-line p-8">
                <Icon className="size-7 text-oxblood" />
                <h3 className="display mt-6 text-3xl">{o.name}</h3>
                <p className="mt-2 text-ink-2">{o.eta}</p>
                <p className="mt-6 text-2xl font-semibold">{o.fee === 0 ? "Free" : naira(o.fee)}</p>
                {o.id === "standard" && <p className="text-sm text-ink-3">Free on orders over ₦60,000</p>}
              </div>
            );
          })}
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          <Link href="/schools" className="btn btn-primary">Find your school</Link>
          <Link href="/partner" className="btn btn-ghost">Become a partner</Link>
        </div>
      </section>
    </>
  );
}
