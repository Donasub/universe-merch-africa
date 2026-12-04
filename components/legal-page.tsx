import { readFile } from "node:fs/promises";
import path from "node:path";
import { PageHero } from "./section-heading";

export async function LegalPage({ eyebrow, title, file, updated }: { eyebrow: string; title: React.ReactNode; file: string; updated: string }) {
  // Static, first-party content kept in /content.
  const html = await readFile(path.join(process.cwd(), "content", file), "utf8");
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={<p className="text-sm text-ink-3">Last updated {updated}</p>} />
      <article className="prose-uma mx-auto max-w-3xl px-5 lg:px-0" dangerouslySetInnerHTML={{ __html: html }} />
    </>
  );
}
