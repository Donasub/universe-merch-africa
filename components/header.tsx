"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { Logo } from "./logo";
import { cart, useCart } from "@/lib/cart-store";

const NAV = [
  { href: "/shop", label: "Shop all" },
  { href: "/schools", label: "Schools" },
  { href: "/new-drops", label: "New drops" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/partner", label: "For schools" },
];

export function Header() {
  const { count } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenu(false);
    setSearch(false);
  }, [pathname]);

  useEffect(() => {
    if (search) inputRef.current?.focus();
  }, [search]);

  return (
    <>
      <div className="relative z-40 bg-oxblood-deep text-paper">
        <div className="mx-auto flex h-9 max-w-[1400px] items-center justify-center gap-6 px-5 text-[0.72rem] tracking-wide">
          <span className="hidden sm:inline">Officially licensed by every partner school</span>
          <span className="hidden size-1 rounded-full bg-gold sm:inline-block" />
          <span>
            <strong className="font-semibold text-gold">Free campus pickup</strong> every Friday
          </span>
          <span className="hidden size-1 rounded-full bg-gold md:inline-block" />
          <span className="hidden md:inline">Free doorstep delivery over ₦60,000</span>
        </div>
      </div>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled ? "border-b border-line bg-paper/85 backdrop-blur-xl" : "bg-paper"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-[1400px] items-center gap-6 px-5 lg:px-8">
          <Logo />
          <nav className="ml-6 hidden items-center gap-1 lg:flex" aria-label="Main">
            {NAV.map((n) => {
              const active = pathname === n.href || (n.href !== "/" && pathname.startsWith(n.href + "/"));
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                    active ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink"
                  }`}
                >
                  {n.label}
                </Link>
              );
            })}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onClick={() => setSearch((v) => !v)}
              className="grid size-11 place-items-center rounded-full hover:bg-paper-2"
              aria-label="Search"
              aria-expanded={search}
            >
              <Search className="size-5" />
            </button>
            <button
              onClick={() => cart.open()}
              className="relative flex h-11 items-center gap-2 rounded-full bg-ink pl-4 pr-3 text-paper transition-colors hover:bg-oxblood"
              aria-label={`Open bag, ${count} items`}
            >
              <ShoppingBag className="size-[1.1rem]" />
              <span className="text-sm font-semibold">Bag</span>
              <span
                className={`grid min-w-6 place-items-center rounded-full px-1.5 text-xs font-bold tabular-nums ${
                  count ? "bg-gold text-ink" : "bg-paper/15"
                }`}
              >
                {count}
              </span>
            </button>
            <button
              onClick={() => setMenu(true)}
              className="grid size-11 place-items-center rounded-full hover:bg-paper-2 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </button>
          </div>
        </div>
        <div
          className={`grid overflow-hidden border-line transition-all duration-300 ${
            search ? "grid-rows-[1fr] border-t" : "grid-rows-[0fr]"
          }`}
        >
          <div className="min-h-0">
            <form
              className="mx-auto flex max-w-[1400px] items-center gap-3 px-5 py-4 lg:px-8"
              onSubmit={(e) => {
                e.preventDefault();
                const q = inputRef.current?.value.trim();
                router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
              }}
            >
              <Search className="size-5 text-ink-3" />
              <input
                ref={inputRef}
                name="q"
                placeholder="Search a school, hoodie, cap…"
                className="display w-full bg-transparent text-2xl outline-none placeholder:text-ink-3/60 md:text-3xl"
                aria-label="Search products"
              />
              <button className="btn btn-primary h-10 text-sm">Search</button>
            </form>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-50 lg:hidden ${menu ? "" : "pointer-events-none"}`}
        aria-hidden={!menu}
      >
        <div
          className={`absolute inset-0 bg-ink/40 backdrop-blur-sm transition-opacity ${menu ? "opacity-100" : "opacity-0"}`}
          onClick={() => setMenu(false)}
        />
        <div
          className={`absolute inset-y-0 right-0 flex w-[min(24rem,100%)] flex-col bg-oxblood-deep p-6 text-paper transition-transform duration-500 ease-[var(--ease-out-quart)] ${
            menu ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between">
            <Logo tone="light" />
            <button onClick={() => setMenu(false)} className="grid size-11 place-items-center rounded-full bg-paper/10" aria-label="Close menu">
              <X className="size-5" />
            </button>
          </div>
          <nav className="mt-12 flex flex-col">
            {NAV.map((n, i) => (
              <Link
                key={n.href}
                href={n.href}
                className="display border-b border-paper/10 py-4 text-4xl transition-colors hover:text-gold"
                style={{ transitionDelay: `${i * 30}ms` }}
              >
                {n.label}
              </Link>
            ))}
            <Link href="/track" className="mt-6 text-paper/70 hover:text-gold">
              Track an order →
            </Link>
          </nav>
          <div className="kente mt-auto h-2 rounded-full" />
        </div>
      </div>
    </>
  );
}
