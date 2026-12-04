/**
 * Applies database migrations and seeds the catalogue.
 *   npm run setup            -> migrate + seed (skips seeding if data exists)
 *   npm run setup -- --reset -> wipe catalogue/orders and reseed
 */
import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { existsSync, readFileSync } from "node:fs";
import * as schema from "../lib/db/schema";
import { SCHOOLS, TEMPLATES, type ColorKey } from "../lib/data";

// Minimal .env loader so the script works without extra dependencies.
for (const file of [".env.local", ".env"]) {
  if (!existsSync(file)) continue;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/);
    if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
}

const client = createClient({
  url: process.env.DATABASE_URL || "file:local.db",
  authToken: process.env.DATABASE_AUTH_TOKEN || undefined,
});
const db = drizzle(client, { schema });

function hash(s: string) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619) >>> 0;
  }
  return h;
}

async function main() {
  await migrate(db, { migrationsFolder: "./drizzle" });
  console.log("✓ migrations applied");

  const reset = process.argv.includes("--reset");
  const existing = await db.select({ id: schema.schools.id }).from(schema.schools).limit(1);
  if (existing.length && !reset) {
    console.log("✓ catalogue already seeded (use --reset to reseed)");
    return;
  }
  if (reset) {
    await db.delete(schema.orderItems);
    await db.delete(schema.orders);
    await db.delete(schema.products);
    await db.delete(schema.schools);
    console.log("✓ cleared existing data");
  }

  let productCount = 0;
  for (const s of SCHOOLS) {
    const [school] = await db
      .insert(schema.schools)
      .values({
        slug: s.slug,
        name: s.name,
        short: s.short,
        city: s.city,
        state: s.state,
        tier: s.tier,
        primaryColor: s.primary,
        secondaryColor: s.secondary,
        founded: s.founded,
      })
      .returning();

    const rows = TEMPLATES.map((t, i) => {
      const h = hash(`${s.slug}:${t.key}`);
      // Lead with the school's own colour, keep at most four colourways.
      const colors: ColorKey[] = [s.primary, ...t.colors.filter((c) => c !== s.primary)].slice(0, 4);
      const rating = Math.min(5, Math.max(4.3, 4.4 + ((h % 7) / 10)));
      return {
        slug: `${s.slug}-${t.key}`,
        schoolId: school.id,
        name: t.name,
        category: t.category,
        art: t.art,
        label: t.label(s.short),
        description: t.description,
        details: t.details,
        price: t.price,
        compareAtPrice: t.compareAt ?? null,
        colors,
        sizes: t.sizes,
        stock: 12 + (h % 70),
        rating: Math.round(rating * 10) / 10,
        reviewCount: 8 + (h % 190),
        sold: (h >> 4) % 400,
        isNew: !!t.isNew,
        featured: !!t.featured,
        active: true,
        createdAt: new Date(Date.now() - ((h % 90) + i) * 86_400_000),
      };
    });
    await db.insert(schema.products).values(rows);
    productCount += rows.length;
  }
  console.log(`✓ seeded ${SCHOOLS.length} schools and ${productCount} products`);
}

main()
  .then(() => client.close())
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
