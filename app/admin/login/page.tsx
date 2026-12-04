import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { adminPassword, isAdmin } from "@/lib/auth";
import { LoginForm } from "./login-form";

export const metadata: Metadata = { title: "Admin sign in", robots: { index: false } };

export default async function AdminLogin() {
  if (await isAdmin()) redirect("/admin");
  const configured = Boolean(adminPassword());
  return (
    <div className="grid min-h-dvh place-items-center bg-oxblood-deep px-5">
      <div className="w-full max-w-sm rounded-[2rem] bg-paper p-8 shadow-2xl">
        <p className="eyebrow text-oxblood-2">Universe Merch · Admin</p>
        <h1 className="display mt-3 text-4xl">Sign in</h1>
        {configured ? (
          <LoginForm devHint={!process.env.ADMIN_PASSWORD} />
        ) : (
          <p className="mt-6 text-sm text-ink-2">
            Admin is disabled. Set <code className="rounded bg-paper-2 px-1">ADMIN_PASSWORD</code> in your environment to enable it.
          </p>
        )}
      </div>
    </div>
  );
}
