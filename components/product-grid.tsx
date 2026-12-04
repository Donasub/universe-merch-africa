import type { ProductWithSchool } from "@/lib/catalog";
import { ProductCard, type CardProduct } from "./product-card";

export function toCard(p: ProductWithSchool): CardProduct {
  return {
    slug: p.slug,
    name: p.name,
    art: p.art,
    label: p.label,
    price: p.price,
    compareAtPrice: p.compareAtPrice,
    colors: p.colors,
    rating: p.rating,
    reviewCount: p.reviewCount,
    isNew: p.isNew,
    stock: p.stock,
    school: { name: p.school.name, short: p.school.short, secondaryColor: p.school.secondaryColor, founded: p.school.founded },
  };
}

export function ProductGrid({ products, columns = 4 }: { products: ProductWithSchool[]; columns?: 3 | 4 }) {
  return (
    <div
      className={`grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 md:grid-cols-3 ${columns === 4 ? "xl:grid-cols-4" : ""}`}
    >
      {products.map((p, i) => (
        <div key={p.id} className="animate-rise" style={{ animationDelay: `${Math.min(i, 8) * 50}ms` }}>
          <ProductCard product={toCard(p)} priority={i < 4} />
        </div>
      ))}
    </div>
  );
}
