"use client";

import { useActionState } from "react";
import { trackOrder } from "@/app/(store)/track/actions";

export function TrackForm() {
  const [error, action, pending] = useActionState(trackOrder, null);
  return (
    <form action={action} className="space-y-4">
      <div>
        <label htmlFor="number" className="label">Order number</label>
        <input id="number" name="number" placeholder="UMA-XXXXXX" required className="field uppercase" />
      </div>
      <div>
        <label htmlFor="email" className="label">Email used at checkout</label>
        <input id="email" name="email" type="email" required className="field" />
      </div>
      {error && <p role="alert" className="text-sm text-crimson">{error}</p>}
      <button disabled={pending} className="btn btn-primary h-13 w-full">
        {pending ? "Looking…" : "Track order"}
      </button>
    </form>
  );
}
