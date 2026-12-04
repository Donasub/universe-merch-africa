import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function SectionHeading({
  eyebrow,
  title,
  action,
  className = "",
}: {
  eyebrow: string;
  title: React.ReactNode;
  action?: { href: string; label: string };
  className?: string;
}) {
  return (
    <div className={`flex flex-col justify-between gap-6 md:flex-row md:items-end ${className}`}>
      <div>
        <p className="eyebrow flex items-center gap-3 text-oxblood-2">
          <span className="h-px w-8 bg-oxblood-2" />
          {eyebrow}
        </p>
        <h2 className="display mt-4 max-w-3xl text-[clamp(2.3rem,4.6vw,4rem)]">{title}</h2>
      </div>
      {action && (
        <Link href={action.href} className="group inline-flex shrink-0 items-center gap-2 border-b-2 border-ink pb-1 font-semibold">
          {action.label}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Link>
      )}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, children }: { eyebrow: string; title: React.ReactNode; intro?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-[1400px] px-5 pb-12 pt-12 lg:px-8 lg:pt-20">
      <p className="eyebrow flex animate-rise items-center gap-3 text-oxblood-2">
        <span className="h-px w-8 bg-oxblood-2" />
        {eyebrow}
      </p>
      <h1 className="display mt-5 max-w-5xl animate-rise text-[clamp(2.8rem,7vw,6rem)] [animation-delay:60ms]">{title}</h1>
      {intro && <div className="mt-6 max-w-2xl animate-rise text-lg leading-relaxed text-ink-2 [animation-delay:120ms]">{intro}</div>}
      {children}
    </section>
  );
}
