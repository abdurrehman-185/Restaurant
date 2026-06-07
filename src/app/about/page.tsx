import type { Metadata } from "next";
import { AboutPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "About",
  description: "Restaurant story page with mission, food philosophy, values, timeline, and calls to action.",
};

export default function Page() {
  return <AboutPage />;
}
