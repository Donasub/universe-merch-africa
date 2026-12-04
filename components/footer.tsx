import Link from "next/link";
import { Logo } from "./logo";
import { Newsletter } from "./newsletter";

const COLUMNS = [
  {
    title: "Shop",
    links: [
      { href: "/shop", label: "All products" },
      { href: "/new-drops", label: "New drops" },
      { href: "/schools?tier=university", label: "Universities" },
      { href: "/schools?tier=high_school", label: "High schools" },
      { href: "/shop?category=hoodies", label: "Hoodies" },
      { href: "/shop?category=jackets", label: "Letterman jackets" },
    ],
  },
  {
    title: "Help",
    links: [
      { href: "/track", label: "Track an order" },
      { href: "/shipping-returns", label: "Shipping & returns" },
      { href: "/size-guide", label: "Size guide" },
      { href: "/contact", label: "Contact us" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/how-it-works", label: "How it works" },
      { href: "/partner", label: "Partner with us" },
      { href: "/privacy", label: "Privacy policy" },
      { href: "/terms", label: "Terms of service" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-24 overflow-hidden bg-oxblood-deep text-paper">
      <div className="kente h-3" />
      <div className="grid-cols-1 mx-auto grid max-w-[1400px] gap-14 px-5 py-16 lg:grid-cols-[1.3fr_2fr] lg:px-8">
        <div className="max-w-md">
          <Logo tone="light" />
          <p className="display mt-8 text-4xl leading-[1.05]">
            Rep your school. <span className="display-italic text-gold">Properly.</span>
          </p>
          <p className="mt-4 text-sm leading-relaxed text-paper/65">
            Get first access to new drops, restocks and campus pickup days.
          </p>
          <div className="mt-5">
            <Newsletter tone="dark" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow text-gold">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[0.95rem] text-paper/75 transition-colors hover:text-paper">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 border-t border-paper/10 px-5 py-6 text-xs text-paper/50 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <p>© {new Date().getFullYear()} Universe Merch Africa. Designed, printed &amp; shipped from Lagos.</p>
        <p>Pay securely with card, bank transfer or USSD via Paystack.</p>
      </div>
      <p
        aria-hidden
        className="varsity pointer-events-none select-none whitespace-nowrap px-5 text-center text-[18vw] leading-[0.8] text-paper/[0.04]"
      >
        UNIVERSE
      </p>
    </footer>
  );
}
