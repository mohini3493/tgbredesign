import type { Metadata } from "next";
import {
  DigitalGarageFaq,
  DigitalGarageRideBand,
} from "@/features/garage/components/DigitalGarageSections";
import { rideAnalyticsFaqs } from "@/features/ride-analytics/ride-analytics-page";
import {
  RideAnalyticsHero,
  RideAnalyticsLean,
  RideAnalyticsReplay,
  RideAnalyticsSummary,
  RideAnalyticsTrackerStrip,
} from "@/features/ride-analytics/components/RideAnalyticsSections";

export const metadata: Metadata = {
  title: "Ride Analytics",
  description:
    "Look back at every turn. Review your route, pace and lean angles after the ride in The Good Biker app.",
};

/** Ride Analytics (app feature) page. App CTAs open the app download popup on the homepage only. */
export default function RideAnalyticsPage() {
  return (
    <>
      <RideAnalyticsHero />
      <RideAnalyticsSummary />
      <RideAnalyticsLean />
      <RideAnalyticsReplay />
      <RideAnalyticsTrackerStrip />
      <DigitalGarageFaq faqs={rideAnalyticsFaqs} />
      <DigitalGarageRideBand />
    </>
  );
}
