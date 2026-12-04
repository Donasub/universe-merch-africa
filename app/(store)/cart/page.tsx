import type { Metadata } from "next";
import { CartPageView } from "@/components/cart-page";

export const metadata: Metadata = { title: "Your bag" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 py-10 lg:px-8 lg:py-14">
      <CartPageView />
    </div>
  );
}
