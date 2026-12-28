import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { garageBikes } from "@/features/garage/garage-page";
import { GarageExplorer } from "@/features/garage/components/GarageExplorer";
import {
  GarageDigital,
  GarageFeatured,
  GarageGearBanner,
  GarageHero,
  GarageReadyToRide,
} from "@/features/garage/components/GarageSections";

export const metadata: Metadata = {
  title: "Garage",
  description:
    "Explore bikes, understand key details, and keep your machine in top shape with The Good Biker's digital garage.",
  // Demo bikes until the bikes API is live
  robots: { index: false, follow: false },
};

/** Bike garage page. Bike detail pages aren't built yet, so detail links open the app download popup. */
export default function GaragePage() {
  return (
    <>
      <GarageHero />
      <Container className="flex flex-col gap-5 pb-6">
        <GarageExplorer bikes={garageBikes} />
        <GarageFeatured />
        <GarageDigital />
        <GarageGearBanner />
      </Container>
      <GarageReadyToRide />
    </>
  );
}
