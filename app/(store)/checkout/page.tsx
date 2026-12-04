import type { Metadata } from "next";
import { CheckoutForm } from "@/components/checkout-form";
import { schoolOptions } from "@/lib/catalog";
import { paystackEnabled } from "@/lib/paystack";

export const metadata: Metadata = { title: "Checkout", robots: { index: false } };

export default async function CheckoutPage() {
  const schools = await schoolOptions();
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-14">
      <CheckoutForm schools={schools.map(({ slug, name, short }) => ({ slug, name, short }))} paystack={paystackEnabled()} />
    </div>
  );
}
