import type { Metadata } from "next";
import { OffersPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Offers",
  description: "Restaurant promotions, promo code copy buttons, expiry labels, and terms.",
};

export default function Page() {
  return <OffersPage />;
}
