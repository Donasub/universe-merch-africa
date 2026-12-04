import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/section-heading";

export const metadata: Metadata = { title: "Our story" };

const VALUES = [
  ["Licensed or nothing", "Nothing ships unless the school's brand team has signed off on it. Every crest is licensed; every royalty goes back to the institution."],
  ["Made on the continent", "Designed, printed and fulfilled in Lagos — so prices stay in Naira and the money stays here."],
  ["Built for students", "Fair prices, free campus pickup and sizes cut for real bodies. If it doesn't fit, we exchange it."],
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title={
          <>
            Built in Lagos. For every campus <span className="display-italic text-oxblood-2">worth repping.</span>
          </>
        }
      />
      <section className="grid-cols-1 mx-auto grid max-w-[1400px] gap-12 px-5 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <blockquote className="display text-3xl leading-tight text-oxblood md:text-4xl">
          “We started this because we were tired of paying ₦12,000 for a T-shirt shipped from Atlanta — with our own
          university&apos;s crest on it. Spelled wrong.”
        </blockquote>
        <div className="space-y-5 text-lg leading-relaxed text-ink-2">
          <p>
            It began at a homecoming. Two friends trying to buy a hoodie found two options: a stall selling fakes on
            tired T-shirt blanks, or an overseas web store with a six-week lead time and a dollar price tag. They
            bought neither.
          </p>
          <p>
            Everyone they asked — UNILAG, Ibadan, OAU, Covenant, ABU — had the same frustration. Beautiful crests,
            proud students, and nowhere to buy proper merchandise. Meanwhile schools were losing revenue to
            third-party knock-offs.
          </p>
          <p>
            <strong className="text-ink">So we built it.</strong> Universe Merch Africa partners directly with
            schools: they control the brand, students get the quality, and everyone keeps the money on the continent.
          </p>
        </div>
      </section>
      <section className="mx-auto max-w-[1400px] px-5 pt-24 lg:px-8">
        <div className="grid-cols-1 grid gap-4 md:grid-cols-3">
          {VALUES.map(([t, b], i) => (
            <div key={t} className="rounded-[2rem] bg-paper-2 p-8">
              <span className="varsity text-5xl text-gold">0{i + 1}</span>
              <h2 className="display mt-4 text-3xl">{t}</h2>
              <p className="mt-3 leading-relaxed text-ink-2">{b}</p>
            </div>
          ))}
        </div>
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="btn btn-primary">Shop the collection</Link>
          <Link href="/partner" className="btn btn-ghost">Partner with us</Link>
        </div>
      </section>
    </>
  );
}
