import type { Metadata } from "next";
import { ReservePage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Reservations",
  description: "Reserve a table with local demo storage and confirmation ID.",
};

export default function Page() {
  return <ReservePage />;
}
