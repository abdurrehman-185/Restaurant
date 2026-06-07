import type { Metadata } from "next";
import { CartPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review cart items, tips, promo codes, pickup, delivery, tax, and checkout totals.",
};

export default function Page() {
  return <CartPage />;
}
