import type { Metadata } from "next";
import { FranchisePage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Franchise",
  description: "Generic franchise and business inquiry page for restaurant templates.",
};

export default function Page() {
  return <FranchisePage />;
}
