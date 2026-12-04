import type { Metadata } from "next";
import { TrackForm } from "@/components/track-form";

export const metadata: Metadata = { title: "Track your order" };

export default function TrackPage() {
  return (
    <div className="grid-cols-1 mx-auto grid max-w-[1100px] items-center gap-12 px-5 py-16 lg:grid-cols-2 lg:px-8 lg:py-24">
      <div>
        <p className="eyebrow text-oxblood-2">Order tracking</p>
        <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)]">
          Where&apos;s my <span className="display-italic text-oxblood-2">merch?</span>
        </h1>
        <p className="mt-5 max-w-md text-ink-2">
          Enter the order number from your receipt email (it starts with UMA-) and the email you checked out with.
        </p>
      </div>
      <div className="rounded-[2rem] border border-line bg-white/50 p-7">
        <TrackForm />
      </div>
    </div>
  );
}
