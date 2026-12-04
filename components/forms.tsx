"use client";

import { useActionState } from "react";
import { CheckCircle2 } from "lucide-react";
import { applyAsPartner, sendMessage, type FormState } from "@/app/actions";

function Err({ state, name }: { state: FormState; name: string }) {
  const msg = state?.errors?.[name];
  return msg ? <p className="mt-1.5 text-xs text-crimson">{msg}</p> : null;
}

function Success({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center py-10 text-center" role="status">
      <CheckCircle2 className="size-14 text-forest" />
      <p className="display mt-5 text-3xl">Received.</p>
      <p className="mt-3 max-w-sm text-ink-2">{message}</p>
    </div>
  );
}

export function PartnerForm() {
  const [state, action, pending] = useActionState(applyAsPartner, null);
  if (state?.ok) return <Success message={state.message} />;
  const inv = (n: string) => !!state?.errors?.[n];
  return (
    <form action={action} className="grid-cols-1 grid gap-4 sm:grid-cols-2" noValidate>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="sm:col-span-2">
        <label className="label" htmlFor="schoolName">School name</label>
        <input id="schoolName" name="schoolName" className="field" aria-invalid={inv("schoolName")} required />
        <Err state={state} name="schoolName" />
      </div>
      <div>
        <label className="label" htmlFor="tier">School type</label>
        <select id="tier" name="tier" className="field" defaultValue="" aria-invalid={inv("tier")}>
          <option value="" disabled>Select…</option>
          <option value="university">University</option>
          <option value="polytechnic">Polytechnic / College of Education</option>
          <option value="high_school">Secondary school</option>
          <option value="other">Other</option>
        </select>
        <Err state={state} name="tier" />
      </div>
      <div>
        <label className="label" htmlFor="studentCount">Number of students</label>
        <select id="studentCount" name="studentCount" className="field" defaultValue="">
          <option value="">Prefer not to say</option>
          <option>Under 1,000</option>
          <option>1,000 – 5,000</option>
          <option>5,000 – 20,000</option>
          <option>20,000 +</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="contactName">Your name</label>
        <input id="contactName" name="contactName" autoComplete="name" className="field" aria-invalid={inv("contactName")} />
        <Err state={state} name="contactName" />
      </div>
      <div>
        <label className="label" htmlFor="role">Your role</label>
        <input id="role" name="role" placeholder="e.g. Registrar, Bursar, SU President" className="field" aria-invalid={inv("role")} />
        <Err state={state} name="role" />
      </div>
      <div>
        <label className="label" htmlFor="p-email">Work email</label>
        <input id="p-email" name="email" type="email" autoComplete="email" className="field" aria-invalid={inv("email")} />
        <Err state={state} name="email" />
      </div>
      <div>
        <label className="label" htmlFor="p-phone">Phone</label>
        <input id="p-phone" name="phone" type="tel" autoComplete="tel" className="field" aria-invalid={inv("phone")} />
        <Err state={state} name="phone" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="message">Anything we should know? <span className="font-normal text-ink-3">(optional)</span></label>
        <textarea id="message" name="message" rows={4} className="field" />
      </div>
      {state && !state.ok && <p className="text-sm text-crimson sm:col-span-2" role="alert">{state.message}</p>}
      <button disabled={pending} className="btn btn-gold h-14 text-base sm:col-span-2">
        {pending ? "Sending…" : "Submit application"}
      </button>
      <p className="text-xs text-ink-3 sm:col-span-2">We reply within 48 hours. No commitment until you sign.</p>
    </form>
  );
}

export function ContactForm({ defaultTopic }: { defaultTopic?: string }) {
  const [state, action, pending] = useActionState(sendMessage, null);
  if (state?.ok) return <Success message={state.message} />;
  const inv = (n: string) => !!state?.errors?.[n];
  return (
    <form action={action} className="grid-cols-1 grid gap-4 sm:grid-cols-2" noValidate>
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div>
        <label className="label" htmlFor="c-name">Name</label>
        <input id="c-name" name="name" autoComplete="name" className="field" aria-invalid={inv("name")} />
        <Err state={state} name="name" />
      </div>
      <div>
        <label className="label" htmlFor="c-email">Email</label>
        <input id="c-email" name="email" type="email" autoComplete="email" className="field" aria-invalid={inv("email")} />
        <Err state={state} name="email" />
      </div>
      <div>
        <label className="label" htmlFor="topic">Topic</label>
        <select id="topic" name="topic" className="field" defaultValue={defaultTopic ?? "order"}>
          <option value="order">An existing order</option>
          <option value="returns">Returns &amp; exchanges</option>
          <option value="sizing">Sizing help</option>
          <option value="partnership">School partnership</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div>
        <label className="label" htmlFor="orderNumber">Order number <span className="font-normal text-ink-3">(if any)</span></label>
        <input id="orderNumber" name="orderNumber" placeholder="UMA-XXXXXX" className="field uppercase" />
      </div>
      <div className="sm:col-span-2">
        <label className="label" htmlFor="body">Message</label>
        <textarea id="body" name="body" rows={5} className="field" aria-invalid={inv("body")} />
        <Err state={state} name="body" />
      </div>
      {state && !state.ok && <p className="text-sm text-crimson sm:col-span-2" role="alert">{state.message}</p>}
      <button disabled={pending} className="btn btn-primary h-14 text-base sm:col-span-2">
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
