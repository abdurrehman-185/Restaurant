import type { Metadata } from "next";
import { MenuPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Menu",
  description: "Interactive restaurant menu with search, filters, customizations, and local cart.",
};

export default function Page() {
  return <MenuPage />;
}
