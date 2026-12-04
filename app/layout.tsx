import type { Metadata, Viewport } from "next";
import "./globals.css";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: {
    default: "Universe Merch Africa — Officially licensed campus merch",
    template: "%s · Universe Merch Africa",
  },
  description:
    "The official storefront for African university and high school merchandise. Hoodies, tees, caps and letterman jackets — licensed by your school, made in Lagos.",
  openGraph: { siteName: "Universe Merch Africa", type: "website" },
};

export const viewport: Viewport = { themeColor: "#2f0d0d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-dvh">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
