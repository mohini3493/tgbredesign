import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ridingCities } from "@/features/cities/cities-index";
import { CitiesExplorer } from "@/features/cities/components/index/CitiesExplorer";
import {
  CitiesAppBand,
  CitiesHero,
  CitiesJoin,
} from "@/features/cities/components/index/CitiesSections";

export const metadata: Metadata = {
  title: "Cities",
  description:
    "Find your riding city. Discover local riders, clubs, rides, events and trails in your city with The Good Biker community.",
};

/** Cities directory. Each card opens that city's guide (or its "coming soon" page). */
export default function CitiesPage() {
  return (
    <>
      <CitiesHero />
      <div className="bg-white">
        <Container className="flex flex-col gap-8 pb-2">
          <CitiesExplorer cities={ridingCities} />
          <CitiesJoin />
        </Container>
        <CitiesAppBand />
      </div>
    </>
  );
}
