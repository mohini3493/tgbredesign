import type { Metadata } from "next";
import {
  DigitalGarageFaq,
  DigitalGarageRideBand,
} from "@/features/garage/components/DigitalGarageSections";
import { rideTrackerFaqs } from "@/features/ride-tracker/ride-tracker-page";
import {
  RideTrackerHero,
  RideTrackerLean,
  RideTrackerMyRides,
  RideTrackerReplay,
} from "@/features/ride-tracker/components/RideTrackerSections";

export const metadata: Metadata = {
  title: "Ride Tracker",
  description:
    "Track your ride, relive every turn. Record your route, distance and ride time with The Good Biker app.",
};

/** Ride Tracker (app feature) page. App CTAs open the app download popup on the homepage only. */
export default function RideTrackerPage() {
  return (
    <>
      <RideTrackerHero />
      <RideTrackerReplay />
      <RideTrackerLean />
      <RideTrackerMyRides />
      <DigitalGarageFaq faqs={rideTrackerFaqs} />
      <DigitalGarageRideBand />
    </>
  );
}
