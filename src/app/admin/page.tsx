import type { Metadata } from "next";
import { AdminPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Demo Admin",
  description: "Password-free local demo admin panel that reads orders, reservations, catering inquiries, contacts, newsletter signups, and rewards from localStorage.",
};

export default function Page() {
  return <AdminPage />;
}
