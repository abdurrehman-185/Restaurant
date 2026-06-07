import type { Metadata } from "next";
import { HomePage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Restaurant Website Template",
  description: "Modern restaurant homepage with ordering, reservations, offers, rewards, catering, reviews, locations, and newsletter flows.",
};

export default function Page() {
  return <HomePage />;
}
