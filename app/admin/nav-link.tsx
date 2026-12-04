"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function NavLink({ href, children, badge }: { href: string; children: React.ReactNode; badge?: number }) {
  const path = usePathname();
  const active = href === "/admin" ? path === href : path.startsWith(href);
  return (
    <Link
      href={href}
      className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
        active ? "bg-paper text-ink" : "text-paper/70 hover:bg-paper/10 hover:text-paper"
      }`}
    >
      <span className="flex items-center gap-3">{children}</span>
      {!!badge && <span className="rounded-full bg-gold px-2 text-xs font-bold text-ink">{badge}</span>}
    </Link>
  );
}
