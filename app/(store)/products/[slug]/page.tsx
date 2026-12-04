import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProduct, relatedProducts } from "@/lib/catalog";
import { CATEGORIES } from "@/lib/data";
import { ProductExperience } from "@/components/buy-box";
import { ProductGrid } from "@/components/product-grid";
import { SectionHeading } from "@/components/section-heading";

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const p = await getProduct((await params).slug);
  return p ? { title: `${p.school.short} ${p.name}`, description: p.description } : {};
}

export default async function ProductPage({ params, searchParams }: PageProps<"/products/[slug]">) {
  const [{ slug }, sp] = await Promise.all([params, searchParams]);
  const product = await getProduct(slug);
  if (!product || !product.active) notFound();
  const related = await relatedProducts(product, 4);
  const category = CATEGORIES.find((c) => c.slug === product.category);

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-5 pt-8 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm text-ink-3">
          <Link href="/shop" className="hover:text-ink">Shop</Link>
          <ChevronRight className="size-3.5" />
          <Link href={`/schools/${product.school.slug}`} className="hover:text-ink">{product.school.name}</Link>
          {category && (
            <>
              <ChevronRight className="size-3.5" />
              <Link href={`/schools/${product.school.slug}?category=${category.slug}`} className="hover:text-ink">{category.name}</Link>
            </>
          )}
        </nav>
      </div>
      <section className="mx-auto max-w-[1400px] px-5 pt-8 lg:px-8">
        <ProductExperience
          initialColor={typeof sp.color === "string" ? sp.color : undefined}
          product={{
            id: product.id,
            slug: product.slug,
            name: product.name,
            art: product.art,
            label: product.label,
            price: product.price,
            compareAtPrice: product.compareAtPrice,
            colors: product.colors,
            sizes: product.sizes,
            stock: product.stock,
            rating: product.rating,
            reviewCount: product.reviewCount,
            isNew: product.isNew,
            school: {
              name: product.school.name,
              short: product.school.short,
              slug: product.school.slug,
              primaryColor: product.school.primaryColor,
              secondaryColor: product.school.secondaryColor,
              founded: product.school.founded,
            },
          }}
        />
      </section>

      <section className="grid-cols-1 mx-auto mt-20 grid max-w-[1400px] gap-10 border-t border-line px-5 pt-14 lg:grid-cols-3 lg:px-8">
        <div>
          <h2 className="eyebrow text-oxblood-2">About this piece</h2>
          <p className="mt-4 leading-relaxed text-ink-2">{product.description}</p>
        </div>
        <div>
          <h2 className="eyebrow text-oxblood-2">Details</h2>
          <ul className="mt-4 space-y-2.5">
            {product.details.map((d) => (
              <li key={d} className="flex items-center gap-3 text-ink-2">
                <span className="size-1.5 rounded-full bg-gold" /> {d}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="eyebrow text-oxblood-2">Delivery &amp; returns</h2>
          <p className="mt-4 leading-relaxed text-ink-2">
            Free pickup on campus every Friday. Doorstep delivery in 3–5 working days (₦2,500, free over ₦60,000) or
            express in 1–2 days. Exchange or return unworn items within 14 days.{" "}
            <Link href="/shipping-returns" className="underline underline-offset-4">Full policy</Link>
          </p>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-5 pt-24 lg:px-8">
          <SectionHeading
            eyebrow={`More from ${product.school.short}`}
            title="Complete the fit."
            action={{ href: `/schools/${product.school.slug}`, label: `Visit the ${product.school.short} store` }}
          />
          <div className="mt-12">
            <ProductGrid products={related} />
          </div>
        </section>
      )}
    </>
  );
}
