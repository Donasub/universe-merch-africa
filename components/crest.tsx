import { colorOf } from "@/lib/data";

/** A school's monogram crest, drawn as a shield in its official colours. */
export function Crest({
  short,
  primary,
  secondary,
  size = 56,
  className = "",
}: {
  short: string;
  primary: string;
  secondary: string;
  size?: number;
  className?: string;
}) {
  const p = colorOf(primary);
  const s = colorOf(secondary);
  const text = short.slice(0, 8);
  const fs = Math.min(30, 60 / (text.length * 0.7));
  return (
    <svg width={size} height={size * 1.15} viewBox="0 0 80 92" className={className} aria-hidden>
      <path d="M40 2 L76 12 V44 C76 68 60 82 40 90 C20 82 4 68 4 44 V12 Z" fill={p.hex} />
      <path d="M40 8 L70 16.5 V44 C70 64 57 76 40 83 C23 76 10 64 10 44 V16.5 Z" fill="none" stroke={s.hex} strokeWidth="2" />
      <path d="M10 30 H70" stroke={s.hex} strokeWidth="1" opacity="0.5" />
      <text x="40" y={52 + fs / 6} textAnchor="middle" fontFamily="Graduate, serif" fontSize={fs} fill={s.hex === p.hex ? p.ink : s.hex}>
        {text}
      </text>
      <path d="M30 68 L40 74 L50 68" stroke={s.hex} strokeWidth="2" fill="none" opacity="0.8" />
    </svg>
  );
}
