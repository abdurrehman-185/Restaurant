import type { Metadata } from "next";
import { CateringPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Catering",
  description: "Catering packages and inquiry form for restaurants and food businesses.",
};

export default function Page() {
  return <CateringPage />;
}
