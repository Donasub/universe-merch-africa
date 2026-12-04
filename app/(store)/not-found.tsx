import Link from "next/link";
import { ProductArt } from "@/components/product-art";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-5 py-20 text-center">
      <ProductArt art="bucket" color="oxblood" accent="mustard" label="404" className="w-56" />
      <h1 className="display mt-6 text-5xl">Lost on campus?</h1>
      <p className="mt-3 text-ink-2">We couldn&apos;t find that page. It may have moved, or the drop sold out.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="btn btn-primary">Back home</Link>
        <Link href="/schools" className="btn btn-ghost">Find your school</Link>
      </div>
    </div>
  );
}
