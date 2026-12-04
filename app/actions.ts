"use server";

import { z } from "zod";
import { db, schema } from "@/lib/db";

export type FormState = { ok: boolean; message: string; errors?: Record<string, string> } | null;

function errorsOf(err: z.ZodError) {
  const out: Record<string, string> = {};
  for (const issue of err.issues) {
    const key = String(issue.path[0] ?? "form");
    out[key] ??= issue.message;
  }
  return out;
}

const email = z.string().trim().toLowerCase().email("Enter a valid email address");

export async function subscribe(_: FormState, form: FormData): Promise<FormState> {
  if (form.get("company")) return { ok: true, message: "You're on the list." }; // honeypot
  const parsed = email.safeParse(form.get("email"));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0].message };
  await db.insert(schema.subscribers).values({ email: parsed.data }).onConflictDoNothing();
  return { ok: true, message: "You're on the list — first dibs on every drop." };
}

const contactSchema = z.object({
  name: z.string().trim().min(2, "Tell us your name").max(80),
  email,
  topic: z.enum(["order", "returns", "sizing", "partnership", "other"], { message: "Pick a topic" }),
  orderNumber: z.string().trim().max(20).optional(),
  body: z.string().trim().min(10, "Give us a little more detail").max(2000),
});

export async function sendMessage(_: FormState, form: FormData): Promise<FormState> {
  if (form.get("company")) return { ok: true, message: "Thanks — we'll be in touch." };
  const parsed = contactSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: "Please fix the highlighted fields.", errors: errorsOf(parsed.error) };
  await db.insert(schema.messages).values({ ...parsed.data, orderNumber: parsed.data.orderNumber || null });
  return { ok: true, message: "Message received. Our team replies within one working day." };
}

const partnerSchema = z.object({
  schoolName: z.string().trim().min(3, "Enter your school's name").max(120),
  tier: z.enum(["university", "polytechnic", "high_school", "other"], { message: "Choose a school type" }),
  contactName: z.string().trim().min(2, "Enter your name").max(80),
  role: z.string().trim().min(2, "Enter your role").max(80),
  email,
  phone: z
    .string()
    .trim()
    .regex(/^\+?[0-9 ()-]{10,18}$/, "Enter a valid phone number"),
  studentCount: z.string().trim().max(20).optional(),
  message: z.string().trim().max(2000).optional(),
});

export async function applyAsPartner(_: FormState, form: FormData): Promise<FormState> {
  if (form.get("company")) return { ok: true, message: "Application received." };
  const parsed = partnerSchema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: "Please fix the highlighted fields.", errors: errorsOf(parsed.error) };
  await db.insert(schema.partnerApplications).values(parsed.data);
  return {
    ok: true,
    message: `Thank you — we've received ${parsed.data.schoolName}'s application. Expect a call from our partnerships team within 48 hours.`,
  };
}
