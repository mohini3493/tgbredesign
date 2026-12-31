import type { Metadata } from "next";
import { DigitalGarageRideBand } from "@/features/garage/components/DigitalGarageSections";
import {
  AppClubManagement,
  AppClubs,
  AppExpenses,
  AppGarage,
  AppGroupTracking,
  AppHero,
  AppMileage,
  AppRidePlanner,
  AppRideTracker,
} from "@/features/app-overview/components/AppOverviewSections";

export const metadata: Metadata = {
  title: "The TGB App",
  description:
    "Find your crew. Ride together. Clubs, ride planning, live group tracking, ride stats, shared expenses, your digital garage and more in the TGB app.",
};

/** App overview: every app feature in one page, each row linking to its feature page. */
export default function AppOverviewPage() {
  return (
    <>
      <AppHero />
      <AppClubs />
      <AppRidePlanner />
      <AppGroupTracking />
      <AppRideTracker />
      <AppExpenses />
      <AppGarage />
      <AppMileage />
      <AppClubManagement />
      <DigitalGarageRideBand />
    </>
  );
}
