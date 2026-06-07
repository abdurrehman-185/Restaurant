import type { Metadata } from "next";
import { LocationsPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Locations",
  description: "Multi-location restaurant page with search, open-now filter, calls, directions, and order links.",
};

export default function Page() {
  return <LocationsPage />;
}
