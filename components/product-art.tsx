import { colorOf } from "@/lib/data";

type Props = {
  art: string;
  color: string;
  accent?: string;
  label: string;
  sub?: string;
  className?: string;
  shadow?: boolean;
  title?: string;
};

function luminance(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function shade(hex: string, amt: number) {
  const n = parseInt(hex.slice(1), 16);
  const f = (v: number) => Math.max(0, Math.min(255, Math.round(v + amt)));
  const r = f((n >> 16) & 255);
  const g = f((n >> 8) & 255);
  const b = f(n & 255);
  return "#" + ((r << 16) | (g << 8) | b).toString(16).padStart(6, "0");
}

function contrast(a: string, b: string) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

/** Picks a print colour that reads well on the garment, preferring the school accent. */
function printColor(garment: string, accent: string) {
  const candidates = [accent, "#efe6d4", "#e6a934", "#1f1b17", "#5b1a1a"];
  for (const c of candidates) if (contrast(garment, c) >= 3.2) return c;
  return luminance(garment) > 0.4 ? "#1f1b17" : "#efe6d4";
}

function fit(text: string, width: number, max: number) {
  return Math.min(max, width / Math.max(1, text.length * 0.72));
}

const SHAPES: Record<string, { body: string[]; dark?: string[] }> = {
  hoodie: {
    body: [
      "M150 105 L105 125 Q80 135 72 165 L50 330 Q48 345 62 348 L95 352 Q105 350 106 338 L118 215 L120 400 Q120 415 135 415 L265 415 Q280 415 280 400 L282 215 L294 338 Q295 350 305 352 L338 348 Q352 345 350 330 L328 165 Q320 135 295 125 L250 105 Q200 135 150 105 Z",
    ],
  },
  tee: {
    body: [
      "M152 92 Q200 118 248 92 L312 112 Q336 122 346 142 L372 204 L320 226 L294 180 L294 408 Q294 420 282 420 L118 420 Q106 420 106 408 L106 180 L80 226 L28 204 L54 142 Q64 122 88 112 Z",
    ],
  },
  cap: {
    body: ["M92 300 Q96 172 200 160 Q304 172 308 300 Z"],
  },
  bucket: {
    body: ["M134 290 L148 194 Q152 170 200 168 Q248 170 252 194 L266 290 Z"],
  },
  jacket: {
    body: ["M140 98 Q200 128 260 98 L286 118 L286 404 Q286 418 272 418 L128 418 Q114 418 114 404 L114 118 Z"],
  },
  tote: {
    body: ["M92 156 L308 156 L326 418 Q327 432 312 432 L88 432 Q73 432 74 418 Z"],
  },
};

export function ProductArt({ art, color, accent = "mustard", label, sub, className, shadow = true, title }: Props) {
  const c = colorOf(color).hex;
  const a = colorOf(accent).hex;
  const ink = printColor(c, a);
  const dark = shade(c, -28);
  const darker = shade(c, -48);
  const light = shade(c, 22);
  const id = `g-${art}-${color}-${accent}`.replace(/[^a-z0-9-]/gi, "");
  const shape = SHAPES[art] ?? SHAPES.tee;

  return (
    <svg viewBox="0 0 400 480" className={className} role="img" aria-label={title ?? `${label} ${art}`}>
      <defs>
        <linearGradient id={`${id}-shade`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.16" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <filter id={`${id}-print`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" result="n" />
          <feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.25" result="mask" />
          <feComposite in="SourceGraphic" in2="mask" operator="in" />
        </filter>
      </defs>

      {shadow && <ellipse cx="200" cy="452" rx="140" ry="12" fill="#2f0d0d" opacity="0.16" />}

      {art === "hoodie" && (
        <path d="M136 122 Q132 70 200 64 Q268 70 264 122 L250 134 Q200 150 150 134 Z" fill={dark} />
      )}

      {art === "tote" && (
        <g fill="none" strokeLinecap="round">
          <path d="M150 160 Q150 62 212 62 Q268 62 266 160" stroke={darker} strokeWidth="13" />
          <path d="M136 160 Q136 52 196 52 Q256 52 252 160" stroke={dark} strokeWidth="13" />
        </g>
      )}

      {art === "jacket" && (
        <g>
          {/* Sleeves in contrast leather */}
          <path
            d="M140 98 L104 118 Q80 130 72 165 L50 330 Q48 345 62 348 L95 352 Q105 350 106 338 L118 215 L114 118 Z"
            fill={luminance(c) > 0.3 ? "#2a2420" : "#ece3d1"}
          />
          <path
            d="M260 98 L296 118 Q320 130 328 165 L350 330 Q352 345 338 348 L305 352 Q295 350 294 338 L282 215 L286 118 Z"
            fill={luminance(c) > 0.3 ? "#2a2420" : "#ece3d1"}
          />
          <path
            d="M140 98 L104 118 Q80 130 72 165 L50 330 Q48 345 62 348 L95 352 Q105 350 106 338 L118 215 L114 118 Z M260 98 L296 118 Q320 130 328 165 L350 330 Q352 345 338 348 L305 352 Q295 350 294 338 L282 215 L286 118 Z"
            fill={`url(#${id}-shade)`}
          />
        </g>
      )}

      {shape.body.map((d) => (
        <g key={d}>
          <path d={d} fill={c} />
          <path d={d} fill={`url(#${id}-shade)`} />
        </g>
      ))}

      {art === "hoodie" && (
        <g>
          <path d="M150 106 Q200 88 250 106 Q244 150 200 160 Q156 150 150 106 Z" fill={darker} />
          <path d="M150 106 Q200 88 250 106" fill="none" stroke={light} strokeWidth="3" opacity="0.5" />
          <rect x="120" y="396" width="160" height="19" rx="4" fill={dark} />
          <path d="M50 330 L62 348 L95 352 L104 336 L96 326 L58 322 Z" fill={dark} opacity="0.9" />
          <path d="M350 330 L338 348 L305 352 L296 336 L304 326 L342 322 Z" fill={dark} opacity="0.9" />
          <path d="M140 322 L260 322 L274 388 L126 388 Z" fill="none" stroke={dark} strokeWidth="2.5" />
          <g stroke={ink} strokeWidth="3" strokeLinecap="round" opacity="0.9">
            <path d="M186 148 Q182 178 184 204" fill="none" />
            <path d="M214 148 Q218 178 216 204" fill="none" />
          </g>
          <path id={`${id}-arc`} d="M118 278 Q200 222 282 278" fill="none" />
          <text
            fontFamily="Graduate, serif"
            fontSize={fit(label, 210, 40)}
            fill={ink}
            textAnchor="middle"
            filter={`url(#${id}-print)`}
          >
            <textPath href={`#${id}-arc`} startOffset="50%">
              {label}
            </textPath>
          </text>
          {sub && (
            <text x="200" y="298" fontFamily="Graduate, serif" fontSize="11" fill={ink} textAnchor="middle" letterSpacing="3" opacity="0.85">
              {sub}
            </text>
          )}
        </g>
      )}

      {art === "tee" && (
        <g>
          <path d="M152 92 Q200 128 248 92" fill="none" stroke={darker} strokeWidth="9" strokeLinecap="round" />
          <path d="M80 226 L28 204 L33 192 L85 214 Z" fill={dark} opacity="0.55" />
          <path d="M320 226 L372 204 L367 192 L315 214 Z" fill={dark} opacity="0.55" />
          <text
            x="200"
            y="248"
            fontFamily="Graduate, serif"
            fontSize={fit(label, 170, 54)}
            fill={ink}
            textAnchor="middle"
            filter={`url(#${id}-print)`}
          >
            {label}
          </text>
          <rect x="150" y="262" width="100" height="3" fill={ink} opacity="0.75" />
          {sub && (
            <text x="200" y="286" fontFamily="Graduate, serif" fontSize="11" fill={ink} textAnchor="middle" letterSpacing="3" opacity="0.85">
              {sub}
            </text>
          )}
        </g>
      )}

      {art === "cap" && (
        <g>
          <path d="M200 160 Q206 230 200 300" stroke={dark} strokeWidth="2" fill="none" />
          <path d="M146 170 Q128 230 130 298" stroke={dark} strokeWidth="2" fill="none" />
          <path d="M254 170 Q272 230 270 298" stroke={dark} strokeWidth="2" fill="none" />
          <circle cx="200" cy="163" r="9" fill={dark} />
          <path d="M66 300 Q200 272 334 300 Q352 334 300 352 Q200 374 100 352 Q48 334 66 300 Z" fill={dark} />
          <path d="M66 300 Q200 272 334 300 Q352 334 300 352 Q200 374 100 352 Q48 334 66 300 Z" fill={`url(#${id}-shade)`} />
          <path d="M80 306 Q200 284 320 306" stroke={light} strokeWidth="2" strokeDasharray="5 5" fill="none" opacity="0.6" />
          <text
            x="200"
            y="256"
            fontFamily="Graduate, serif"
            fontSize={fit(label, 150, 44)}
            fill={ink}
            stroke={shade(ink, -40)}
            strokeWidth="1"
            textAnchor="middle"
          >
            {label}
          </text>
        </g>
      )}

      {art === "bucket" && (
        <g>
          <path d="M150 190 Q200 206 250 190" stroke={dark} strokeWidth="2" fill="none" />
          <path d="M134 284 Q200 298 266 284 Q318 290 346 332 Q350 344 334 348 Q200 376 66 348 Q50 344 54 332 Q82 290 134 284 Z" fill={dark} />
          <path d="M134 284 Q200 298 266 284 Q318 290 346 332 Q350 344 334 348 Q200 376 66 348 Q50 344 54 332 Q82 290 134 284 Z" fill={`url(#${id}-shade)`} />
          <path d="M66 338 Q200 366 334 338" stroke={light} strokeWidth="2" strokeDasharray="5 5" fill="none" opacity="0.55" />
          <path d="M136 290 Q200 304 264 290" stroke={darker} strokeWidth="3" fill="none" opacity="0.7" />
          <circle cx="162" cy="212" r="3.5" fill={darker} />
          <circle cx="238" cy="212" r="3.5" fill={darker} />
          <text x="200" y="256" fontFamily="Graduate, serif" fontSize={fit(label, 118, 34)} fill={ink} textAnchor="middle">
            {label}
          </text>
        </g>
      )}

      {art === "jacket" && (
        <g>
          {/* Striped rib collar, cuffs, waistband */}
          <path d="M140 98 Q200 140 260 98 L252 90 Q200 124 148 90 Z" fill={a} />
          <path d="M146 96 Q200 132 254 96" stroke={c} strokeWidth="3" fill="none" />
          <rect x="114" y="394" width="172" height="24" rx="5" fill={dark} />
          <rect x="114" y="400" width="172" height="4" fill={a} />
          <rect x="114" y="408" width="172" height="4" fill={a} />
          <path d="M50 330 L62 348 L95 352 L104 336 L96 326 L58 322 Z" fill={dark} />
          <path d="M350 330 L338 348 L305 352 L296 336 L304 326 L342 322 Z" fill={dark} />
          <line x1="200" y1="120" x2="200" y2="394" stroke={darker} strokeWidth="2" />
          {[150, 200, 250, 300, 350].map((y) => (
            <circle key={y} cx="200" cy={y} r="5" fill={a} stroke={darker} strokeWidth="1.5" />
          ))}
          <text
            x="244"
            y="232"
            fontFamily="Graduate, serif"
            fontSize="78"
            fill={a}
            stroke={luminance(a) > 0.4 ? "#1f1b17" : "#efe6d4"}
            strokeWidth="6"
            paintOrder="stroke"
            textAnchor="middle"
          >
            {label.slice(0, 1)}
          </text>
        </g>
      )}

      {art === "tote" && (
        <g>
          <path d="M92 156 L308 156 L310 182 L90 182 Z" fill={dark} opacity="0.65" />
          <path d="M96 176 L304 176" stroke={light} strokeWidth="2" strokeDasharray="5 5" opacity="0.6" />
          <circle cx="200" cy="268" r="62" fill="none" stroke={ink} strokeWidth="3" opacity="0.9" />
          <circle cx="200" cy="268" r="54" fill="none" stroke={ink} strokeWidth="1.2" opacity="0.7" />
          <text
            x="200"
            y={268 + fit(label, 92, 34) / 3}
            fontFamily="Graduate, serif"
            fontSize={fit(label, 92, 34)}
            fill={ink}
            textAnchor="middle"
            filter={`url(#${id}-print)`}
          >
            {label}
          </text>
          <text x="200" y="372" fontFamily="Graduate, serif" fontSize="13" fill={ink} textAnchor="middle" letterSpacing="4" opacity="0.85">
            {sub ?? "OFFICIAL MERCH"}
          </text>
        </g>
      )}
    </svg>
  );
}
