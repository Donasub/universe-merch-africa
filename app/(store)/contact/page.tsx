import type { Metadata } from "next";
import Link from "next/link";
import { Clock, Mail, MapPin } from "lucide-react";
import { ContactForm } from "@/components/forms";

export const metadata: Metadata = { title: "Contact us" };

export default async function ContactPage({ searchParams }: PageProps<"/contact">) {
  const sp = await searchParams;
  const topic = typeof sp.topic === "string" ? sp.topic : undefined;
  return (
    <div className="grid-cols-1 mx-auto grid max-w-[1400px] gap-12 px-5 py-14 lg:grid-cols-[1fr_1.3fr] lg:px-8 lg:py-20">
      <div>
        <p className="eyebrow text-oxblood-2">Contact</p>
        <h1 className="display mt-4 text-[clamp(2.8rem,6vw,5rem)]">
          Talk to a <span className="display-italic text-oxblood-2">human.</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-ink-2">
          Order question, sizing doubt or partnership idea — our Lagos team reads every message.
        </p>
        <ul className="mt-10 space-y-5 text-ink-2">
          <li className="flex gap-4">
            <Mail className="size-5 shrink-0 text-oxblood" />
            <span>
              <strong className="block text-ink">Email</strong>
              <a href="mailto:hello@universemerch.africa" className="underline underline-offset-4">hello@universemerch.africa</a>
            </span>
          </li>
          <li className="flex gap-4">
            <Clock className="size-5 shrink-0 text-oxblood" />
            <span>
              <strong className="block text-ink">Hours</strong>
              Mon–Fri, 9am–5pm WAT · replies within one working day
            </span>
          </li>
          <li className="flex gap-4">
            <MapPin className="size-5 shrink-0 text-oxblood" />
            <span>
              <strong className="block text-ink">Studio</strong>
              Ikeja, Lagos, Nigeria
            </span>
          </li>
        </ul>
        <p className="mt-10 text-sm text-ink-3">
          Looking for an order? <Link href="/track" className="underline underline-offset-4">Track it here</Link> first.
        </p>
      </div>
      <div className="rounded-[2rem] border border-line bg-white/50 p-6 md:p-8">
        <ContactForm defaultTopic={topic} />
      </div>
    </div>
  );
}
