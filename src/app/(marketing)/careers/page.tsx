import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import {
  CareersCta,
  CareersHero,
  CareersImpact,
  CareersJourney,
  CareersOpenings,
  CareersValues,
} from "@/features/careers/components/CareersSections";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Your next adventure starts here. Help The Good Biker shape the future of motorcycling, community and technology.",
};

export default function CareersPage() {
  return (
    <>
      <CareersHero />
      <div className="bg-white">
        <Container>
          <CareersValues />
          <CareersImpact />
          <CareersOpenings />
        </Container>
      </div>
      <CareersJourney />
      <CareersCta />
    </>
  );
}
