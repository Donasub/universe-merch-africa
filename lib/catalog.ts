import "server-only";
import { and, asc, desc, eq, gte, inArray, like, lte, or, sql, type SQL } from "drizzle-orm";
import { db, schema } from "./db";

const { products, schools } = schema;

export type ProductWithSchool = schema.Product & { school: schema.School };

const productSelect = { product: products, school: schools };

function merge(rows: { product: schema.Product; school: schema.School }[]): ProductWithSchool[] {
  return rows.map((r) => ({ ...r.product, school: r.school }));
}

export type SortKey = "featured" | "new" | "price-asc" | "price-desc" | "popular";

export type ProductQuery = {
  q?: string;
  school?: string;
  category?: string;
  tier?: string;
  size?: string;
  min?: number;
  max?: number;
  sort?: SortKey;
  page?: number;
  perPage?: number;
  onlyNew?: boolean;
};

export async function listProducts(query: ProductQuery) {
  const where: SQL[] = [eq(products.active, true)];
  if (query.q) {
    const term = `%${query.q.trim()}%`;
    where.push(or(like(products.name, term), like(schools.name, term), like(schools.short, term), like(products.label, term))!);
  }
  if (query.school) where.push(eq(schools.slug, query.school));
  if (query.category) where.push(eq(products.category, query.category));
  if (query.tier === "university" || query.tier === "high_school") where.push(eq(schools.tier, query.tier));
  if (query.size) where.push(sql`exists (select 1 from json_each(${products.sizes}) where value = ${query.size})`);
  if (query.min) where.push(gte(products.price, query.min));
  if (query.max) where.push(lte(products.price, query.max));
  if (query.onlyNew) where.push(eq(products.isNew, true));

  const order = {
    featured: [desc(products.featured), desc(products.sold), asc(products.id)],
    new: [desc(products.isNew), desc(products.createdAt), asc(products.id)],
    "price-asc": [asc(products.price), asc(products.id)],
    "price-desc": [desc(products.price), asc(products.id)],
    popular: [desc(products.sold), asc(products.id)],
  }[query.sort ?? "featured"];

  const perPage = query.perPage ?? 24;
  const page = Math.max(1, query.page ?? 1);
  const cond = and(...where);

  const [rows, [{ count }]] = await Promise.all([
    db
      .select(productSelect)
      .from(products)
      .innerJoin(schools, eq(products.schoolId, schools.id))
      .where(cond)
      .orderBy(...order)
      .limit(perPage)
      .offset((page - 1) * perPage),
    db
      .select({ count: sql<number>`count(*)` })
      .from(products)
      .innerJoin(schools, eq(products.schoolId, schools.id))
      .where(cond),
  ]);

  return { items: merge(rows), total: Number(count), page, pages: Math.max(1, Math.ceil(Number(count) / perPage)) };
}

export async function getProduct(slug: string) {
  const rows = await db
    .select(productSelect)
    .from(products)
    .innerJoin(schools, eq(products.schoolId, schools.id))
    .where(eq(products.slug, slug))
    .limit(1);
  return merge(rows)[0] ?? null;
}

export async function getProductsByIds(ids: number[]) {
  if (!ids.length) return [];
  const rows = await db
    .select(productSelect)
    .from(products)
    .innerJoin(schools, eq(products.schoolId, schools.id))
    .where(inArray(products.id, ids));
  return merge(rows);
}

export async function relatedProducts(p: ProductWithSchool, limit = 4) {
  const rows = await db
    .select(productSelect)
    .from(products)
    .innerJoin(schools, eq(products.schoolId, schools.id))
    .where(and(eq(products.active, true), eq(products.schoolId, p.schoolId), sql`${products.id} != ${p.id}`))
    .orderBy(desc(products.sold))
    .limit(limit);
  return merge(rows);
}

export async function featuredProducts(limit = 8) {
  // One featured piece per school, spread across the network.
  const rows = await db
    .select(productSelect)
    .from(products)
    .innerJoin(schools, eq(products.schoolId, schools.id))
    .where(and(eq(products.active, true), eq(products.featured, true)))
    .orderBy(desc(products.sold))
    .limit(80);
  const seen = new Set<number>();
  const perArt = new Map<string, number>();
  const out: ProductWithSchool[] = [];
  for (const r of merge(rows)) {
    if (seen.has(r.schoolId) || (perArt.get(r.art) ?? 0) >= 2) continue;
    seen.add(r.schoolId);
    perArt.set(r.art, (perArt.get(r.art) ?? 0) + 1);
    out.push(r);
    if (out.length >= limit) break;
  }
  return out;
}

export async function listSchools(opts: { tier?: string; q?: string } = {}) {
  const where: SQL[] = [];
  if (opts.tier === "university" || opts.tier === "high_school") where.push(eq(schools.tier, opts.tier));
  if (opts.q) {
    const term = `%${opts.q.trim()}%`;
    where.push(or(like(schools.name, term), like(schools.short, term), like(schools.city, term), like(schools.state, term))!);
  }
  return db
    .select({
      school: schools,
      productCount: sql<number>`(select count(*) from products p where p.school_id = ${schools.id} and p.active = 1)`,
    })
    .from(schools)
    .where(where.length ? and(...where) : undefined)
    .orderBy(asc(schools.name));
}

export async function getSchool(slug: string) {
  const [s] = await db.select().from(schools).where(eq(schools.slug, slug)).limit(1);
  return s ?? null;
}

export async function schoolOptions() {
  return db
    .select({ slug: schools.slug, name: schools.name, short: schools.short, tier: schools.tier, primaryColor: schools.primaryColor })
    .from(schools)
    .orderBy(asc(schools.name));
}

export async function catalogStats() {
  const [row] = await db
    .select({
      schools: sql<number>`(select count(*) from schools)`,
      products: sql<number>`(select count(*) from products where active = 1)`,
    })
    .from(schools)
    .limit(1);
  return { schools: Number(row?.schools ?? 0), products: Number(row?.products ?? 0) };
}
