import type { Metadata } from "next";
import { PageHero } from "@/components/section-heading";
import { ShopView } from "@/components/shop-view";
import { CATEGORIES } from "@/lib/data";

export const metadata: Metadata = { title: "Shop all" };

export default async function ShopPage({ searchParams }: PageProps<"/shop">) {
  const sp = await searchParams;
  const category = CATEGORIES.find((c) => c.slug === sp.category);
  return (
    <>
      <PageHero
        eyebrow="The full catalogue"
        title={
          category ? (
            <>
              {category.name}, <span className="display-italic text-oxblood-2">every campus.</span>
            </>
          ) : (
            <>
              Shop every <span className="display-italic text-oxblood-2">campus.</span>
            </>
          )
        }
        intro={category?.blurb ?? "Officially licensed gear from every partner university and high school, in one place."}
      />
      <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
        <ShopView searchParams={sp} basePath="/shop" />
      </div>
    </>
  );
}
