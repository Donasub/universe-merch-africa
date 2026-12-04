import Link from "next/link";

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const fg = tone === "dark" ? "text-ink" : "text-paper";
  return (
    <Link href="/" className={`group flex items-center gap-2.5 ${fg}`} aria-label="Universe Merch Africa — home">
      <span className="relative grid size-10 place-items-center rounded-full bg-oxblood text-paper transition-transform duration-500 group-hover:rotate-[-8deg]">
        <span className="varsity text-lg leading-none">U</span>
        <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-paper bg-gold" />
      </span>
      <span className="leading-none">
        <span className="display block text-[1.35rem] font-semibold">
          Universe<span className={`display-italic font-normal ${tone === "dark" ? "text-oxblood-2" : "text-gold"}`}>merch</span>
        </span>
        <span className="eyebrow mt-0.5 hidden text-[0.55rem] opacity-60 sm:block">Africa · Official campus goods</span>
      </span>
    </Link>
  );
}
