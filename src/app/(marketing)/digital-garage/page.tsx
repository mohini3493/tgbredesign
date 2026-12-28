import type { Metadata } from "next";
import {
  DigitalGarageBikes,
  DigitalGarageFaq,
  DigitalGarageFuelStrip,
  DigitalGarageHero,
  DigitalGarageRenewals,
  DigitalGarageRideBand,
  DigitalGarageService,
} from "@/features/garage/components/DigitalGarageSections";

export const metadata: Metadata = {
  title: "Digital Garage",
  description:
    "Keep service records and renewal dates together for every motorcycle with The Good Biker app's digital garage.",
  // Demo garage data until the garage API is live
  robots: { index: false, follow: false },
};

/** Digital Garage (app feature) page. Not linked anywhere yet; in-app actions open the app download popup. */
export default function DigitalGaragePage() {
  return (
    <>
      <DigitalGarageHero />
      <DigitalGarageService />
      <DigitalGarageRenewals />
      <DigitalGarageBikes />
      <DigitalGarageFuelStrip />
      <DigitalGarageFaq />
      <DigitalGarageRideBand />
    </>
  );
}
