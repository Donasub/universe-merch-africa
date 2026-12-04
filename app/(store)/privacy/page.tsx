import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title={<>Privacy <span className="display-italic text-oxblood-2">policy.</span></>}
      file="privacy.html"
      updated="December 2026"
    />
  );
}
