import type { Metadata } from "next";
import {
  DigitalGarageFaq,
  DigitalGarageRideBand,
} from "@/features/garage/components/DigitalGarageSections";
import { groupRideFaqs } from "@/features/group-ride/group-ride-page";
import {
  GroupRideHero,
  GroupRideMap,
  GroupRidePlannerStrip,
  GroupRideRiders,
  GroupRideUpdates,
} from "@/features/group-ride/components/GroupRideSections";

export const metadata: Metadata = {
  title: "Group Ride Tracking",
  description:
    "One ride, one shared map. See how your group can share positions and ride updates in The Good Biker app.",
};

/** Group Ride Tracking (app feature) page. App CTAs open the app download popup on the homepage only. */
export default function GroupRideTrackingPage() {
  return (
    <>
      <GroupRideHero />
      <GroupRideMap />
      <GroupRideUpdates />
      <GroupRideRiders />
      <GroupRidePlannerStrip />
      <DigitalGarageFaq faqs={groupRideFaqs} />
      <DigitalGarageRideBand />
    </>
  );
}
