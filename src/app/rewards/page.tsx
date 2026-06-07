import type { Metadata } from "next";
import { RewardsPage } from "@/components/pages";

export const metadata: Metadata = {
  title: "Rewards",
  description: "Loyalty rewards signup and mock member dashboard stored locally.",
};

export default function Page() {
  return <RewardsPage />;
}
