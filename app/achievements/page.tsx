import type { Metadata } from "next";
import AchievementsPageClient from "./achievement-client";
import Breadcrumb from "@/components/Breadcrumb";

export const metadata: Metadata = {
  title: "Achievements",
  description:
    "Academic results, sports participation, cultural events, and achievements of Zenith Public School Dehri.",
  openGraph: {
    title: "Achievements | Zenith Public School",
    description: "Our academic and co-curricular achievements.",
  },
};

export default function AchievementsPage() {
  return (
    <>
      <Breadcrumb items={[{ name: "Achievements", url: "/achievements" }]} />
      <AchievementsPageClient />
    </>
  );
}