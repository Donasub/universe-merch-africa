import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, MapPin } from "lucide-react";
import { getSchool } from "@/lib/catalog";
import { colorOf } from "@/lib/data";
import { Crest } from "@/components/crest";
import { ProductArt } from "@/components/product-art";
import { ShopView } from "@/components/shop-view";

export async function generateMetadata({ params }: PageProps<"/schools/[slug]">): Promise<Metadata> {
  const school = await getSchool((await params).slug);
  return school
    ? { title: `${school.name} official store`, description: `Officially licensed ${school.name} hoodies, tees, caps and jackets.` }
    : {};
}

export default async function SchoolPage({ params, searchParams }: PageProps<"/schools/[slug]">) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const school = await getSchool(slug);
  if (!school) notFound();
  const p = colorOf(school.primaryColor);
  const s = colorOf(school.secondaryColor);

  return (
    <>
      <section className="relative overflow-hidden" style={{ background: p.hex, color: p.ink }}>
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08]"
          style={{ backgroundImage: `repeating-linear-gradient(-45deg, ${s.hex} 0 2px, transparent 2px 22px)` }}
        />
        <p
          aria-hidden
          className="varsity pointer-events-none absolute -right-6 bottom-[-0.15em] select-none text-[24vw] leading-none opacity-[0.07] lg:text-[18vw]"
        >
          {school.short}
        </p>
        <div className="grid-cols-1 relative mx-auto grid max-w-[1400px] items-center gap-10 px-5 py-14 lg:grid-cols-[1.4fr_1fr] lg:px-8 lg:py-20">
          <div>
            <Link href="/schools" className="inline-flex items-center gap-2 text-sm opacity-75 hover:opacity-100">
              <ArrowLeft className="size-4" /> All schools
            </Link>
            <div className="mt-8 flex items-center gap-5">
              <Crest short={school.short} primary={school.secondaryColor} secondary={school.primaryColor} size={76} className="animate-rise" />
              <div>
                <p className="eyebrow flex items-center gap-2 opacity-80">
                  <BadgeCheck className="size-4" style={{ color: s.hex }} /> Official licensed store
                </p>
                <p className="mt-2 flex items-center gap-1.5 text-sm opacity-75">
                  <MapPin className="size-4" /> {school.city}, {school.state}
                  {school.founded && <> · Est. {school.founded}</>}
                </p>
              </div>
            </div>
            <h1 className="display mt-8 animate-rise text-[clamp(2.8rem,6.5vw,5.6rem)] [animation-delay:80ms]">{school.name}</h1>
            <p className="mt-5 max-w-xl animate-rise text-lg opacity-80 [animation-delay:140ms]">
              Hoodies, tees, headwear and letterman jackets in {s.name.toLowerCase()} and {p.name.toLowerCase()} — approved by{" "}
              {school.short} and made in Lagos. Collect free on campus every Friday.
            </p>
          </div>
          <div className="relative mx-auto hidden aspect-square w-full max-w-sm lg:block">
            <div className="absolute inset-6 rounded-full" style={{ background: s.hex, opacity: 0.9 }} />
            <ProductArt
              art="hoodie"
              color={school.primaryColor === "cream" ? "charcoal" : "cream"}
              accent={school.primaryColor}
              label={`${school.short} '26`}
              sub={school.founded ? `EST. ${school.founded}` : undefined}
              className="relative h-full w-full animate-float drop-shadow-2xl [--r:3deg]"
            />
          </div>
        </div>
        <div className="kente h-2" />
      </section>

      <div className="mx-auto max-w-[1400px] px-5 pt-12 lg:px-8">
        <ShopView searchParams={sp} basePath={`/schools/${school.slug}`} fixed={{ school: school.slug }} hideSchool />
      </div>
    </>
  );
}
