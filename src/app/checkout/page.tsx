import type { Metadata } from "next";
import { CheckoutPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Mock local checkout for restaurant pickup and delivery orders.",
};

export default function Page() {
  return <CheckoutPage />;
}
