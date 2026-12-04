import Link from "next/link";
import { ArrowRight, BadgeCheck, MapPin, RotateCcw, ShieldCheck, Truck } from "lucide-react";
import { catalogStats, featuredProducts, listSchools, schoolOptions } from "@/lib/catalog";
import { CATEGORIES, colorOf } from "@/lib/data";
import { ProductArt } from "@/components/product-art";
import { ProductGrid } from "@/components/product-grid";
import { SchoolFinder } from "@/components/school-finder";
import { Crest } from "@/components/crest";
import { SectionHeading } from "@/components/section-heading";

const CATEGORY_ART: Record<string, { art: string; color: string; accent: string; label: string; bg: string }> = {
  hoodies: { art: "hoodie", color: "oxblood", accent: "mustard", label: "UNILAG '26", bg: "#e6a934" },
  "t-shirts": { art: "tee", color: "cream", accent: "forest", label: "UI", bg: "#2f4a2a" },
  headwear: { art: "bucket", color: "forest", accent: "cream", label: "BUK", bg: "#ebe2d2" },
  jackets: { art: "jacket", color: "navy", accent: "mustard", label: "KC", bg: "#5b1a1a" },
  accessories: { art: "tote", color: "cream", accent: "oxblood", label: "OAU", bg: "#1a2847" },
};

const STEPS = [
  { n: "01", title: "Find your campus", body: "Every partner school has its own storefront — your crest, your colours, your wordmark." },
  { n: "02", title: "Pick your piece", body: "Hoodies, tees, caps, letterman jackets. Choose size and colourway; every item is licensed." },
  { n: "03", title: "Pay how you like", body: "Card, bank transfer or USSD through Paystack. Prices in Naira, VAT included." },
  { n: "04", title: "Collect on Friday", body: "Free pickup on campus every Friday — or doorstep and express delivery nationwide." },
];

export default async function HomePage() {
  const [featured, schools, options, stats] = await Promise.all([
    featuredProducts(8),
    listSchools(),
    schoolOptions(),
    catalogStats(),
  ]);
  const marquee = schools.map((s) => s.school);
  const spotlight = schools.filter((s) => s.school.tier === "university").slice(0, 6);

  return (
    <>
      {/* ---------- HERO ---------- */}
      <section className="relative overflow-hidden">
        <div className="grid-cols-1 mx-auto grid max-w-[1400px] items-center gap-12 px-5 pb-20 pt-10 lg:grid-cols-[1.1fr_1fr] lg:px-8 lg:pb-28 lg:pt-16">
          <div className="relative z-10">
            <p className="eyebrow flex animate-rise items-center gap-3 text-oxblood-2">
              <span className="h-px w-10 bg-oxblood-2" />
              Official campus merch · {stats.schools} partner schools
            </p>
            <h1 className="display mt-6 animate-rise text-[clamp(3.4rem,8.5vw,7.6rem)] [animation-delay:80ms]">
              Wear your
              <br />
              <span className="relative inline-block">
                campus.
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden>
                  <path d="M3 9 Q75 2 150 7 T297 5" stroke="#e6a934" strokeWidth="6" fill="none" strokeLinecap="round" />
                </svg>
              </span>
              <br />
              <span className="display-italic font-light text-oxblood-2">Own the legacy.</span>
            </h1>
            <p className="mt-8 max-w-lg animate-rise text-lg leading-relaxed text-ink-2 [animation-delay:160ms]">
              Hoodies, tees and letterman jackets, licensed directly by Nigeria&apos;s top universities and high
              schools. Students get the real thing. Schools earn on every sale.
            </p>
            <div className="mt-9 animate-rise [animation-delay:240ms]">
              <SchoolFinder schools={options} />
            </div>
            <div className="mt-6 flex animate-rise flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-2 [animation-delay:320ms]">
              <Link href="/shop" className="group inline-flex items-center gap-2 font-semibold text-ink">
                Shop everything
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <span className="flex items-center gap-1.5">
                <BadgeCheck className="size-4 text-forest" /> Licensed by every school we sell
              </span>
            </div>
          </div>

          {/* Composition */}
          <div className="relative mx-auto aspect-[5/6] w-full max-w-[560px] animate-rise [animation-delay:200ms]">
            <div className="absolute inset-x-[8%] bottom-0 top-[6%] overflow-hidden rounded-t-full bg-oxblood">
              <div className="absolute inset-0 opacity-25 [background:repeating-radial-gradient(circle_at_50%_110%,transparent_0_22px,#e6a934_22px_23px)]" />
              <p className="varsity absolute inset-x-0 top-[16%] text-center text-[5.5rem] leading-none text-paper/10">EST.</p>
            </div>
            <div className="absolute inset-x-[10%] bottom-[2%] top-[14%] animate-float [--r:-2deg]">
              <ProductArt art="hoodie" color="cream" accent="oxblood" label="UNILAG '26" sub="EST. 1962" className="h-full w-full drop-shadow-2xl" />
            </div>
            <div className="absolute -left-2 top-[12%] w-[34%] rotate-[-9deg] rounded-3xl bg-paper-2 p-2 shadow-xl ring-1 ring-line sm:-left-6">
              <ProductArt art="cap" color="forest" accent="mustard" label="UI" shadow={false} className="w-full" />
            </div>
            <div className="absolute -right-1 top-[4%] w-[30%] rotate-[7deg] rounded-3xl bg-gold p-2 shadow-xl sm:-right-4">
              <ProductArt art="tee" color="navy" accent="mustard" label="OAU" shadow={false} className="w-full" />
            </div>
            <div className="absolute -left-3 bottom-[14%] flex items-center gap-3 rounded-2xl bg-paper px-4 py-3 shadow-xl ring-1 ring-line sm:-left-10">
              <span className="grid size-10 place-items-center rounded-full bg-forest text-paper">
                <MapPin className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold">Free campus pickup</span>
                <span className="text-xs text-ink-3">Every Friday · {stats.schools} campuses</span>
              </span>
            </div>
            <div className="absolute -right-2 bottom-[30%] rounded-2xl bg-ink px-4 py-3 text-paper shadow-xl sm:-right-8">
              <span className="eyebrow block text-[0.6rem] text-gold">Featured drop</span>
              <span className="display block text-xl">Varsity Hoodie</span>
              <span className="text-sm text-paper/70">from ₦18,500</span>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- MARQUEE ---------- */}
      <section aria-label="Partner schools" className="border-y border-line bg-paper-2/70 py-5">
        <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
          <div className="flex shrink-0 animate-marquee items-center gap-10 pr-10 hover:[animation-play-state:paused]">
            {[...marquee, ...marquee].map((s, i) => (
              <Link
                key={`${s.slug}-${i}`}
                href={`/schools/${s.slug}`}
                className="flex shrink-0 items-center gap-3 opacity-80 transition-opacity hover:opacity-100"
                tabIndex={i >= marquee.length ? -1 : undefined}
              >
                <Crest short={s.short} primary={s.primaryColor} secondary={s.secondaryColor} size={30} />
                <span className="varsity text-sm text-ink-2">{s.short}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FEATURED ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-24 lg:px-8">
        <SectionHeading
          eyebrow="This week's drop"
          title={
            <>
              Fresh off the <span className="display-italic text-oxblood-2">press.</span>
            </>
          }
          action={{ href: "/shop", label: "Shop all products" }}
        />
        <div className="mt-12">
          <ProductGrid products={featured} />
        </div>
      </section>

      {/* ---------- CATEGORIES ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 lg:px-8">
        <SectionHeading eyebrow="Shop by category" title="Everything your campus wears." />
        <div className="mt-12 grid auto-rows-[15rem] grid-cols-2 gap-4 md:grid-cols-4 md:auto-rows-[17rem]">
          {CATEGORIES.map((c, i) => {
            const a = CATEGORY_ART[c.slug];
            const big = i === 0;
            const dark = !["#e6a934", "#ebe2d2"].includes(a.bg);
            return (
              <Link
                key={c.slug}
                href={`/shop?category=${c.slug}`}
                className={`group relative overflow-hidden rounded-[2rem] p-6 ${big ? "col-span-2 row-span-2" : ""}`}
                style={{ background: a.bg, color: dark ? "#f4eee3" : "#1d1512" }}
              >
                <div className="relative z-10 max-w-[60%]">
                  <h3 className={`display ${big ? "text-5xl md:text-6xl" : "text-3xl"}`}>{c.name}</h3>
                  <p className={`mt-2 text-sm opacity-75 ${big ? "" : "hidden xl:block"}`}>{c.blurb}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold">
                    Shop {c.name.toLowerCase()}
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
                <ProductArt
                  art={a.art}
                  color={a.color}
                  accent={a.accent}
                  label={a.label}
                  shadow={false}
                  className={`absolute transition-transform duration-700 ease-[var(--ease-out-quart)] group-hover:-translate-y-2 group-hover:rotate-[-3deg] ${
                    big ? "-bottom-6 -right-6 h-[85%]" : "-bottom-4 -right-4 h-[68%]"
                  }`}
                />
              </Link>
            );
          })}
        </div>
      </section>

      {/* ---------- HOW IT WORKS ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 lg:px-8">
        <SectionHeading
          eyebrow="How it works"
          title={
            <>
              From pick to parcel in <span className="display-italic text-oxblood-2">four steps.</span>
            </>
          }
          action={{ href: "/how-it-works", label: "Learn more" }}
        />
        <ol className="grid-cols-1 mt-12 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s) => (
            <li key={s.n} className="group relative bg-paper p-8 transition-colors hover:bg-paper-2">
              <span className="varsity text-6xl text-paper-3 transition-colors group-hover:text-gold">{s.n}</span>
              <h3 className="display mt-6 text-2xl">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-2">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- SCHOOLS ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 lg:px-8">
        <SectionHeading
          eyebrow="Partner storefronts"
          title="Find your school's store."
          action={{ href: "/schools", label: `Browse all ${stats.schools} schools` }}
        />
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {spotlight.map(({ school: s, productCount }) => (
            <Link
              key={s.slug}
              href={`/schools/${s.slug}`}
              className="card-lift group relative flex flex-col items-center overflow-hidden rounded-[1.75rem] px-4 pb-6 pt-8 text-center"
              style={{ background: colorOf(s.primaryColor).hex, color: colorOf(s.primaryColor).ink }}
            >
              <Crest short={s.short} primary={s.secondaryColor} secondary={s.primaryColor} size={64} />
              <h3 className="mt-5 text-[0.95rem] font-semibold leading-tight">{s.name}</h3>
              <p className="mt-1 text-xs opacity-70">
                {s.city} · {productCount} items
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ---------- PARTNER BAND ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-28 lg:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-oxblood-deep px-6 py-16 text-paper md:px-14 md:py-20">
          <div className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(45deg,#e6a934_0_2px,transparent_2px_18px)]" />
          <div className="grid-cols-1 relative grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-end">
            <div>
              <p className="eyebrow text-gold">For school administrators</p>
              <h2 className="display mt-5 text-[clamp(2.6rem,5.5vw,4.8rem)]">
                Your crest.
                <br />
                <span className="display-italic text-gold">Your storefront.</span>
              </h2>
              <p className="mt-6 max-w-lg leading-relaxed text-paper/70">
                Stop losing your brand to knock-offs at the gate. We design, produce, store and ship — you approve
                every design and earn a royalty on every unit sold.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/partner#apply" className="btn btn-gold">
                  Apply to partner <ArrowRight className="size-4" />
                </Link>
                <Link href="/partner" className="btn btn-ghost border-paper/40 hover:!bg-paper hover:!text-ink">
                  See the benefits
                </Link>
              </div>
            </div>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl bg-paper/10">
              {[
                ["15%", "Royalty on every sale"],
                ["₦0", "Setup cost to the school"],
                ["30d", "From signing to live store"],
                ["100%", "Design approval stays with you"],
              ].map(([v, l]) => (
                <div key={l} className="bg-oxblood-deep p-6">
                  <dt className="sr-only">{l}</dt>
                  <dd className="display text-5xl text-gold">{v}</dd>
                  <dd className="mt-2 text-sm text-paper/65">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ---------- TRUST ---------- */}
      <section className="mx-auto max-w-[1400px] px-5 pt-20 lg:px-8">
        <ul className="grid-cols-1 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: BadgeCheck, title: "Officially licensed", body: "Every product approved by the school." },
            { icon: Truck, title: "Made in Lagos", body: "Designed, printed and shipped locally." },
            { icon: RotateCcw, title: "14-day returns", body: "Wrong size? Exchange it, no fuss." },
            { icon: ShieldCheck, title: "Secure checkout", body: "Card, transfer or USSD via Paystack." },
          ].map(({ icon: Icon, title, body }) => (
            <li key={title} className="flex items-start gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-paper-2 text-oxblood">
                <Icon className="size-5" />
              </span>
              <span>
                <span className="block font-semibold">{title}</span>
                <span className="text-sm text-ink-3">{body}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
