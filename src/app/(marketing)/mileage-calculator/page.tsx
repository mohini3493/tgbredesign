import type { Metadata } from "next";
import { DigitalGarageRideBand } from "@/features/garage/components/DigitalGarageSections";
import {
  MileageFuelCost,
  MileageHero,
  MileageHistory,
  MileageHowTo,
} from "@/features/mileage/components/MileageSections";

export const metadata: Metadata = {
  title: "Bike Mileage Calculator",
  description:
    "Every litre counts. Calculate your motorcycle's real mileage (km/L), total fuel cost and cost per kilometre.",
};

/** Mileage calculator page: a working km/L + fuel cost calculator, plus the app's mileage history feature. */
export default function MileageCalculatorPage() {
  return (
    <>
      <MileageHero />
      <MileageFuelCost />
      <MileageHowTo />
      <MileageHistory />
      <DigitalGarageRideBand />
    </>
  );
}
