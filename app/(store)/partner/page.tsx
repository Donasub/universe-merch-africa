import type { Metadata } from "next";
import { BarChart3, Banknote, PackageCheck, Palette, ShieldCheck, Store } from "lucide-react";
import { PartnerForm } from "@/components/forms";
import { ProductArt } from "@/components/product-art";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Partner with us",
  description: "Get an officially licensed merch storefront for your school — zero setup cost, 15% royalty on every sale.",
};

const BENEFITS = [
  { icon: Store, title: "A branded storefront", body: "Your crest, colours and wordmark on a dedicated store students can trust is the real thing." },
  { icon: Banknote, title: "15% royalty per sale", body: "Paid monthly by bank transfer. No upfront investment, no inventory risk — pure upside." },
  { icon: Palette, title: "Full creative control", body: "Every design is submitted for your sign-off. Nothing bearing your crest goes live without it." },
  { icon: BarChart3, title: "Monthly reporting", body: "Item-level sales, royalties earned, pickup volumes and forecasts on the first of every month." },
  { icon: PackageCheck, title: "Hands-off operations", body: "We design, manufacture, warehouse and ship. Your team never touches a parcel." },
  { icon: ShieldCheck, title: "Anti-counterfeit shield", body: "A licensed store gives students a legitimate alternative to knock-offs sold at the gate." },
];

const JOURNEY = [
  { day: "Day 1–3", title: "Initial call", body: "Submit the form below. We schedule a 30-minute call with your admin team within 48 hours." },
  { day: "Day 4–14", title: "Brand onboarding", body: "Share your crest, colours and guidelines. We draft a first product line and mockups." },
  { day: "Day 15–21", title: "Design approval", body: "Review every product. Request changes, swap colourways or add items until it's right." },
  { day: "Day 22–30", title: "Storefront live", body: "Your store goes public, students start ordering, and royalties accrue from the first sale." },
];

const FAQ = [
  ["Does the school pay anything?", "No. We fund design, stock and fulfilment. The school's only commitment is approving designs."],
  ["How are royalties calculated?", "15% of the retail price (excluding delivery) on every unit sold, reported and paid monthly."],
  ["Can we end the partnership?", "Yes. Contract length and exit terms are agreed with each school during onboarding."],
  ["Do you work with secondary schools?", "Yes — we partner with universities and secondary schools alike, and their alumni buy too."],
];

export default function PartnerPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-oxblood-deep text-paper">
        <div className="absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(45deg,#e6a934_0_2px,transparent_2px_20px)]" />
        <div className="grid-cols-1 relative mx-auto grid max-w-[1400px] items-center gap-12 px-5 py-20 lg:grid-cols-[1.3fr_1fr] lg:px-8 lg:py-28">
          <div>
            <p className="eyebrow text-gold">For school administrators</p>
            <h1 className="display mt-6 animate-rise text-[clamp(3rem,7vw,6.2rem)]">
              Your campus.
              <br />
              <span className="display-italic text-gold">Your storefront.</span>
            </h1>
            <p className="mt-7 max-w-xl animate-rise text-lg leading-relaxed text-paper/75 [animation-delay:100ms]">
              Tired of third parties printing knock-off merch with your crest? Get a dedicated, officially licensed
              store — we handle design, stock, fulfilment and delivery. You keep creative control and earn on every
              unit sold.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#apply" className="btn btn-gold">Apply to partner</a>
              <a href="#benefits" className="btn btn-ghost border-paper/40 hover:!bg-paper hover:!text-ink">See the benefits</a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              ["15%", "Royalty on every sale"],
              ["₦0", "Setup cost — we invest the stock"],
              ["30", "Days from signing to live store"],
              ["100%", "Design approval stays with you"],
            ].map(([v, l], i) => (
              <div key={l} className="animate-rise rounded-3xl border border-paper/10 bg-paper/5 p-6" style={{ animationDelay: `${150 + i * 60}ms` }}>
                <dd className="display text-5xl text-gold">{v}</dd>
                <dt className="mt-2 text-sm text-paper/65">{l}</dt>
              </div>
            ))}
          </dl>
        </div>
        <div className="kente h-2" />
      </section>

      <section id="benefits" className="mx-auto max-w-[1400px] scroll-mt-28 px-5 pt-24 lg:px-8">
        <SectionHeading
          eyebrow="Why partner"
          title={
            <>
              Everything to gain. <span className="display-italic text-oxblood-2">Nothing to risk.</span>
            </>
          }
        />
        <div className="grid-cols-1 mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, body }) => (
            <div key={title} className="card-lift rounded-[2rem] border border-line bg-white/40 p-7">
              <span className="grid size-12 place-items-center rounded-2xl bg-oxblood text-gold">
                <Icon className="size-5" />
              </span>
              <h3 className="display mt-6 text-2xl">{title}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-[1400px] px-5 pt-28 lg:px-8">
        <SectionHeading eyebrow="The partnership journey" title="From first call to live store in 30 days." />
        <ol className="grid-cols-1 mt-12 grid gap-6 md:grid-cols-4">
          {JOURNEY.map((j, i) => (
            <li key={j.title} className="relative border-t-2 border-ink pt-6">
              <span className="varsity text-sm text-oxblood-2">0{i + 1} · {j.day}</span>
              <h3 className="display mt-3 text-2xl">{j.title}</h3>
              <p className="mt-2 text-ink-2">{j.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="apply" className="mx-auto max-w-[1400px] scroll-mt-28 px-5 pt-28 lg:px-8">
        <div className="grid-cols-1 grid gap-10 overflow-hidden rounded-[2.5rem] bg-paper-2 p-6 md:p-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow text-oxblood-2">Apply to partner</p>
            <h2 className="display mt-4 text-[clamp(2.4rem,4.5vw,3.8rem)]">Let&apos;s build your school&apos;s store.</h2>
            <p className="mt-4 max-w-md text-ink-2">
              Tell us a little about your institution. Our partnerships team will call within 48 hours.
            </p>
            <dl className="mt-10 space-y-6">
              {FAQ.map(([q, a]) => (
                <div key={q}>
                  <dt className="font-semibold">{q}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-ink-2">{a}</dd>
                </div>
              ))}
            </dl>
            <ProductArt art="jacket" color="oxblood" accent="mustard" label="Y" className="mt-6 hidden w-48 lg:block" />
          </div>
          <div className="rounded-[2rem] bg-paper p-6 md:p-8">
            <PartnerForm />
          </div>
        </div>
      </section>
    </>
  );
}
