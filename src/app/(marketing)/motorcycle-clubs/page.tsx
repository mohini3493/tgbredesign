import type { Metadata } from "next";
import {
  DigitalGarageFaq,
  DigitalGarageRideBand,
} from "@/features/garage/components/DigitalGarageSections";
import {
  MotorcycleClubsDiscovery,
  MotorcycleClubsHero,
  MotorcycleClubsLeadStrip,
  MotorcycleClubsProfile,
  MotorcycleClubsUpcoming,
} from "@/features/motorcycle-clubs/components/MotorcycleClubsSections";
import { clubsFaqs } from "@/features/motorcycle-clubs/motorcycle-clubs-page";

export const metadata: Metadata = {
  title: "Motorcycle Clubs",
  description:
    "Find your club. Ride together. Discover motorcycle clubs near you in the TGB app, see their upcoming rides and join the next one.",
};

/** App feature page for Clubs (the /clubs directory lists the clubs themselves). */
export default function MotorcycleClubsPage() {
  return (
    <>
      <MotorcycleClubsHero />
      <MotorcycleClubsDiscovery />
      <MotorcycleClubsProfile />
      <MotorcycleClubsUpcoming />
      <MotorcycleClubsLeadStrip />
      <DigitalGarageFaq faqs={clubsFaqs} />
      <DigitalGarageRideBand />
    </>
  );
}
