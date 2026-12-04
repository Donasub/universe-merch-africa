"use client";

import { useActionState } from "react";
import { login } from "../actions";

export function LoginForm({ devHint }: { devHint: boolean }) {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="mt-6 space-y-4">
      <div>
        <label htmlFor="password" className="label">Password</label>
        <input id="password" name="password" type="password" autoComplete="current-password" required autoFocus className="field" />
      </div>
      {error && <p className="text-sm text-crimson" role="alert">{error}</p>}
      {devHint && <p className="text-xs text-ink-3">Development mode: the default password is <code>admin</code>.</p>}
      <button disabled={pending} className="btn btn-primary w-full">{pending ? "Checking…" : "Sign in"}</button>
    </form>
  );
}
