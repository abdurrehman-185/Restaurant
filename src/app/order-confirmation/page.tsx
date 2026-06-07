import type { Metadata } from "next";
import { OrderConfirmationPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description: "Mock order confirmation with receipt, order number, and estimated ready time.",
};

export default function Page() {
  return <OrderConfirmationPage />;
}
