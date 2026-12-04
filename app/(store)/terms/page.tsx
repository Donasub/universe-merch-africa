import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Terms of service" };

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Terms of <span className="display-italic text-oxblood-2">service.</span></>}
      file="terms.html"
      updated="December 2026"
    />
  );
}
