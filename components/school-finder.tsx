"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState } from "react";
import { ArrowUpRight, Search } from "lucide-react";
import { colorOf } from "@/lib/data";

type Option = { slug: string; name: string; short: string; tier: string; primaryColor: string };

export function SchoolFinder({ schools, placeholder = "Find your school…" }: { schools: Option[]; placeholder?: string }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const listId = useId();

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return schools.slice(0, 6);
    return schools.filter((s) => s.name.toLowerCase().includes(t) || s.short.toLowerCase().includes(t)).slice(0, 6);
  }, [q, schools]);

  const go = (s: Option) => router.push(`/schools/${s.slug}`);

  return (
    <div className="relative w-full max-w-xl">
      <div className="flex h-16 items-center gap-3 rounded-full border-[1.5px] border-ink/80 bg-white/70 pl-6 pr-2 shadow-[0_20px_50px_-25px_rgba(47,13,13,0.45)] backdrop-blur transition focus-within:border-ink focus-within:bg-white">
        <Search className="size-5 shrink-0 text-ink-3" />
        <input
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((a) => Math.min(results.length - 1, a + 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((a) => Math.max(0, a - 1));
            } else if (e.key === "Enter" && results[active]) {
              e.preventDefault();
              go(results[active]);
            } else if (e.key === "Escape") setOpen(false);
          }}
          placeholder={placeholder}
          role="combobox"
          aria-expanded={open}
          aria-controls={listId}
          aria-autocomplete="list"
          aria-label="Find your school"
          className="min-w-0 flex-1 bg-transparent text-lg outline-none placeholder:text-ink-3/70"
        />
        <button
          type="button"
          onClick={() => (results[active] ? go(results[active]) : router.push("/schools"))}
          className="btn btn-primary h-12"
        >
          Go to store
        </button>
      </div>
      {open && (
        <ul
          id={listId}
          role="listbox"
          className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 overflow-hidden rounded-3xl border border-line bg-paper p-2 shadow-2xl"
        >
          {results.length === 0 && <li className="px-4 py-3 text-sm text-ink-3">No partner school matches “{q}” yet.</li>}
          {results.map((s, i) => (
            <li key={s.slug} role="option" aria-selected={i === active}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => go(s)}
                onMouseEnter={() => setActive(i)}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left ${i === active ? "bg-paper-2" : ""}`}
              >
                <span
                  className="varsity grid size-9 shrink-0 place-items-center rounded-full text-[0.6rem]"
                  style={{ background: colorOf(s.primaryColor).hex, color: colorOf(s.primaryColor).ink }}
                >
                  {s.short.slice(0, 4)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-medium">{s.name}</span>
                  <span className="text-xs text-ink-3">{s.tier === "university" ? "University" : "High school"}</span>
                </span>
                <ArrowUpRight className="size-4 text-ink-3" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
