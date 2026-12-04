import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink, Inbox, LayoutDashboard, LogOut, Package, ReceiptText, School } from "lucide-react";
import { requireAdmin } from "@/lib/auth";
import { dashboardStats } from "@/lib/admin";
import { paystackEnabled } from "@/lib/paystack";
import { logout } from "../actions";
import { NavLink } from "../nav-link";

export const metadata: Metadata = { title: { default: "Admin", template: "%s · Admin" }, robots: { index: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const s = await dashboardStats();
  return (
    <div className="min-h-dvh lg:grid lg:grid-cols-[15rem_1fr]">
      <aside className="flex flex-col bg-oxblood-deep p-4 text-paper lg:sticky lg:top-0 lg:h-dvh">
        <Link href="/admin" className="flex items-center gap-2.5 px-2 py-3">
          <span className="varsity grid size-9 place-items-center rounded-full bg-gold text-ink">U</span>
          <span className="leading-tight">
            <span className="display block text-lg">Universe</span>
            <span className="eyebrow text-[0.55rem] text-paper/50">Admin console</span>
          </span>
        </Link>
        <nav className="mt-6 flex gap-1 overflow-x-auto lg:flex-col">
          <NavLink href="/admin"><LayoutDashboard className="size-4" /> Overview</NavLink>
          <NavLink href="/admin/orders" badge={s.toFulfil}><ReceiptText className="size-4" /> Orders</NavLink>
          <NavLink href="/admin/products"><Package className="size-4" /> Products</NavLink>
          <NavLink href="/admin/applications" badge={s.newApplications}><School className="size-4" /> Partners</NavLink>
          <NavLink href="/admin/messages" badge={s.openMessages}><Inbox className="size-4" /> Messages</NavLink>
        </nav>
        <div className="mt-auto hidden space-y-2 pt-6 text-sm lg:block">
          <p className={`rounded-xl px-3 py-2 text-xs ${paystackEnabled() ? "bg-forest/40" : "bg-gold/20 text-gold"}`}>
            Payments: {paystackEnabled() ? "Paystack live" : "Demo mode"}
          </p>
          <Link href="/" target="_blank" className="flex items-center gap-2 rounded-xl px-3 py-2 text-paper/70 hover:bg-paper/10">
            <ExternalLink className="size-4" /> View store
          </Link>
          <form action={logout}>
            <button className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-paper/70 hover:bg-paper/10">
              <LogOut className="size-4" /> Sign out
            </button>
          </form>
        </div>
      </aside>
      <div className="min-w-0 px-5 py-8 lg:px-10 lg:py-10">{children}</div>
    </div>
  );
}
