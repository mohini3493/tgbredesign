import type { Metadata } from "next";
import {
  AboutUsCommunity,
  AboutUsHero,
  AboutUsPillars,
  AboutUsRideBand,
  AboutUsStory,
} from "@/features/about/components/AboutUsSections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "More than a ride. The Good Biker connects the people, places and experiences that make motorcycling special.",
};

/** About Us page. App CTAs open the app download popup on the homepage only. */
export default function AboutUsPage() {
  return (
    <>
      <AboutUsHero />
      <AboutUsStory />
      <AboutUsPillars />
      <AboutUsCommunity />
      <AboutUsRideBand />
    </>
  );
}
