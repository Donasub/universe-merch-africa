import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { asc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { ProductForm } from "../../../product-form";

export default async function EditProduct({ params }: PageProps<"/admin/products/[id]">) {
  const { id } = await params;
  const schools = await db
    .select({ id: schema.schools.id, name: schema.schools.name, secondaryColor: schema.schools.secondaryColor })
    .from(schema.schools)
    .orderBy(asc(schema.schools.name));

  let initial;
  if (id === "new") {
    initial = {
      name: "",
      price: 9500,
      compareAtPrice: null,
      stock: 50,
      description: "",
      label: "",
      category: "t-shirts",
      art: "tee",
      colors: ["charcoal", "cream"],
      sizes: ["S", "M", "L", "XL"],
      details: ["Officially licensed"],
      schoolId: schools[0]?.id ?? 0,
      active: true,
      featured: false,
      isNew: true,
    };
  } else {
    const [p] = await db.select().from(schema.products).where(eq(schema.products.id, Number(id))).limit(1);
    if (!p) notFound();
    initial = p;
  }

  return (
    <div className="space-y-6">
      <Link href="/admin/products" className="inline-flex items-center gap-2 text-sm text-ink-3 hover:text-ink">
        <ArrowLeft className="size-4" /> Products
      </Link>
      <h1 className="display text-5xl">{id === "new" ? "New product" : initial.name}</h1>
      <ProductForm initial={initial} schools={schools} />
    </div>
  );
}
