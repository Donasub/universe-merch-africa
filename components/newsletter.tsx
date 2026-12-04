"use client";

import { useActionState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { subscribe } from "@/app/actions";

export function Newsletter({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [state, action, pending] = useActionState(subscribe, null);
  return (
    <form action={action} className="w-full">
      <div
        className={`flex h-14 items-center rounded-full border p-1.5 pl-5 transition-colors focus-within:border-gold ${
          tone === "dark" ? "border-paper/20 bg-paper/5" : "border-line bg-white/60"
        }`}
      >
        <input
          type="email"
          name="email"
          required
          placeholder="you@school.edu.ng"
          aria-label="Email address"
          className="min-w-0 flex-1 bg-transparent text-[0.95rem] outline-none placeholder:opacity-50"
        />
        <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
        <button disabled={pending} className="btn btn-gold h-full px-5" aria-label="Subscribe">
          {state?.ok ? <Check className="size-4" /> : <ArrowRight className="size-4" />}
        </button>
      </div>
      <p className={`mt-2 min-h-5 pl-5 text-xs ${state && !state.ok ? "text-crimson" : "opacity-70"}`} aria-live="polite">
        {state?.message ?? "Drop alerts only. No spam, unsubscribe anytime."}
      </p>
    </form>
  );
}
