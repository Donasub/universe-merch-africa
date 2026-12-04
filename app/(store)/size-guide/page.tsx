import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/section-heading";

export const metadata: Metadata = { title: "Size guide" };

const TABLES = [
  {
    name: "T-shirts",
    fit: "Unisex · regular fit",
    note: "220–260gsm cotton, pre-shrunk — expect around 2% shrinkage after the first wash. Between sizes? Size down for slim, up for oversized.",
    rows: [
      ["XS", 94, 66, 42, 20],
      ["S", 99, 68, 44, 21],
      ["M", 104, 71, 46, 22],
      ["L", 110, 73, 48, 23],
      ["XL", 116, 75, 50, 24],
      ["XXL", 122, 77, 52, 25],
    ],
  },
  {
    name: "Hoodies",
    fit: "Unisex · relaxed fit",
    note: "Heavyweight brushed fleece, cut roomier than our tees. Layering over a thick tee? Stay true to size.",
    rows: [
      ["S", 106, 68, 50, 63],
      ["M", 112, 70, 52, 64],
      ["L", 118, 72, 54, 65],
      ["XL", 124, 74, 56, 66],
      ["XXL", 132, 76, 58, 67],
    ],
  },
  {
    name: "Letterman jackets",
    fit: "Unisex · structured fit",
    note: "Structured wool-blend body — it doesn't stretch. True to size for a classic drape, or size up to layer a hoodie underneath.",
    rows: [
      ["S", 108, 69, 50, 64],
      ["M", 114, 71, 52, 65],
      ["L", 120, 73, 54, 66],
      ["XL", 126, 75, 56, 67],
      ["XXL", 134, 77, 58, 68],
    ],
  },
];

export default function SizeGuidePage() {
  return (
    <>
      <PageHero
        eyebrow="Help · Size guide"
        title={<>Get the fit right <span className="display-italic text-oxblood-2">the first time.</span></>}
        intro="Our pieces are cut roomier through the chest and shoulders and standard through the length. Lay a garment you love flat, measure seam to seam, and compare."
      />
      <div className="mx-auto max-w-[1100px] space-y-10 px-5 lg:px-8">
        {TABLES.map((t) => (
          <section key={t.name} className="overflow-hidden rounded-[2rem] border border-line bg-white/40">
            <div className="flex flex-wrap items-end justify-between gap-2 border-b border-line px-6 py-5">
              <h2 className="display text-3xl">{t.name}</h2>
              <p className="eyebrow text-ink-3">{t.fit} · centimetres</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[32rem] text-left text-sm">
                <thead className="bg-paper-2/60 text-ink-3">
                  <tr>
                    {["Size", "Chest", "Length", "Shoulder", "Sleeve"].map((h) => (
                      <th key={h} className="px-6 py-3 font-semibold">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {t.rows.map(([size, ...vals]) => (
                    <tr key={size} className="hover:bg-paper-2/40">
                      <td className="varsity px-6 py-3">{size}</td>
                      {vals.map((v, i) => (
                        <td key={i} className="px-6 py-3 tabular-nums">{v} cm</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="border-t border-line px-6 py-4 text-sm text-ink-2"><strong>Fabric note:</strong> {t.note}</p>
          </section>
        ))}
        <section className="rounded-[2rem] bg-paper-2 p-8">
          <h2 className="display text-3xl">Headwear &amp; totes</h2>
          <p className="mt-3 text-ink-2">
            Snapbacks adjust from 54–61cm. Bucket hats fit 56–59cm head circumference. Totes are 38 × 42cm with a
            10cm gusset — they take a 15&quot; laptop.
          </p>
        </section>
        <p className="text-center text-ink-2">
          Still unsure? <Link href="/contact?topic=sizing" className="underline underline-offset-4">Ask us</Link> — and
          remember, exchanges are free within 14 days.
        </p>
      </div>
    </>
  );
}
