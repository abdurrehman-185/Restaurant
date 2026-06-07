import type { Metadata } from "next";
import { ContactPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Contact",
  description: "Restaurant contact form, contact cards, and FAQ accordion.",
};

export default function Page() {
  return <ContactPage />;
}
