import { sql } from "drizzle-orm";
import { index, integer, real, sqliteTable, text } from "drizzle-orm/sqlite-core";

const createdAt = () =>
  integer("created_at", { mode: "timestamp" })
    .notNull()
    .default(sql`(unixepoch())`);

export const schools = sqliteTable("schools", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  short: text("short").notNull(),
  city: text("city").notNull(),
  state: text("state").notNull(),
  tier: text("tier", { enum: ["university", "high_school"] }).notNull(),
  primaryColor: text("primary_color").notNull(),
  secondaryColor: text("secondary_color").notNull(),
  founded: integer("founded"),
  createdAt: createdAt(),
});

export const products = sqliteTable(
  "products",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull().unique(),
    schoolId: integer("school_id")
      .notNull()
      .references(() => schools.id),
    name: text("name").notNull(),
    category: text("category").notNull(),
    art: text("art").notNull(),
    label: text("label").notNull(),
    description: text("description").notNull(),
    details: text("details", { mode: "json" }).$type<string[]>().notNull(),
    price: integer("price").notNull(),
    compareAtPrice: integer("compare_at_price"),
    colors: text("colors", { mode: "json" }).$type<string[]>().notNull(),
    sizes: text("sizes", { mode: "json" }).$type<string[]>().notNull(),
    stock: integer("stock").notNull().default(50),
    rating: real("rating").notNull().default(4.7),
    reviewCount: integer("review_count").notNull().default(0),
    sold: integer("sold").notNull().default(0),
    isNew: integer("is_new", { mode: "boolean" }).notNull().default(false),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    createdAt: createdAt(),
  },
  (t) => [index("products_school_idx").on(t.schoolId), index("products_category_idx").on(t.category)],
);

export const orders = sqliteTable("orders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  number: text("number").notNull().unique(),
  accessToken: text("access_token").notNull(),
  email: text("email").notNull(),
  name: text("name").notNull(),
  phone: text("phone").notNull(),
  deliveryMethod: text("delivery_method").notNull(),
  address: text("address"),
  city: text("city"),
  state: text("state"),
  pickupSchoolId: integer("pickup_school_id").references(() => schools.id),
  notes: text("notes"),
  subtotal: integer("subtotal").notNull(),
  shippingFee: integer("shipping_fee").notNull(),
  total: integer("total").notNull(),
  status: text("status").notNull().default("pending_payment"),
  paymentProvider: text("payment_provider").notNull(),
  paymentReference: text("payment_reference"),
  paidAt: integer("paid_at", { mode: "timestamp" }),
  createdAt: createdAt(),
});

export const orderItems = sqliteTable("order_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  orderId: integer("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  productId: integer("product_id")
    .notNull()
    .references(() => products.id),
  productName: text("product_name").notNull(),
  schoolName: text("school_name").notNull(),
  art: text("art").notNull(),
  label: text("label").notNull(),
  color: text("color").notNull(),
  size: text("size").notNull(),
  unitPrice: integer("unit_price").notNull(),
  quantity: integer("quantity").notNull(),
});

export const partnerApplications = sqliteTable("partner_applications", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  schoolName: text("school_name").notNull(),
  tier: text("tier").notNull(),
  contactName: text("contact_name").notNull(),
  role: text("role").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  studentCount: text("student_count"),
  message: text("message"),
  status: text("status").notNull().default("new"),
  createdAt: createdAt(),
});

export const messages = sqliteTable("messages", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  email: text("email").notNull(),
  topic: text("topic").notNull(),
  orderNumber: text("order_number"),
  body: text("body").notNull(),
  handled: integer("handled", { mode: "boolean" }).notNull().default(false),
  createdAt: createdAt(),
});

export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  createdAt: createdAt(),
});

export type School = typeof schools.$inferSelect;
export type Product = typeof products.$inferSelect;
export type Order = typeof orders.$inferSelect;
export type OrderItem = typeof orderItems.$inferSelect;
