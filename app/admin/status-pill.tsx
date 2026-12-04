import { statusLabel } from "@/lib/data";

const TONES: Record<string, string> = {
  pending_payment: "bg-paper-3 text-ink-2",
  paid: "bg-gold/30 text-ink",
  processing: "bg-gold/30 text-ink",
  shipped: "bg-sky-200/60 text-ink",
  ready_for_pickup: "bg-sky-200/60 text-ink",
  delivered: "bg-forest/15 text-forest",
  cancelled: "bg-crimson/10 text-crimson",
  new: "bg-gold/30 text-ink",
  contacted: "bg-sky-200/60 text-ink",
  onboarding: "bg-sky-200/60 text-ink",
  live: "bg-forest/15 text-forest",
  declined: "bg-crimson/10 text-crimson",
};

export function StatusPill({ status }: { status: string }) {
  return (
    <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold first-letter:uppercase ${TONES[status] ?? "bg-paper-2"}`}>
      {statusLabel(status).replace(/_/g, " ")}
    </span>
  );
}
