import type { Metadata } from "next";
import { PageHero } from "@/components/section-heading";
import { ShopView } from "@/components/shop-view";

export const metadata: Metadata = { title: "New drops" };

export default async function NewDropsPage({ searchParams }: PageProps<"/new-drops">) {
  const sp = await searchParams;
  return (
    <>
      <PageHero
        eyebrow="Just landed"
        title={
          <>
            New <span className="display-italic text-oxblood-2">drops.</span>
          </>
        }
        intro="The latest pieces from our Lagos studio — limited first runs, approved by your school, restocked when they sell out."
      />
      <div className="mx-auto max-w-[1400px] px-5 lg:px-8">
        <ShopView searchParams={{ sort: "new", ...sp }} basePath="/new-drops" fixed={{ onlyNew: true }} />
      </div>
    </>
  );
}
