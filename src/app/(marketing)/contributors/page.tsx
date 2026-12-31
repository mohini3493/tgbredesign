import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import {
  ContributorsCta,
  ContributorsHero,
  ContributorsMatters,
  ContributorsMeet,
  ContributorsWays,
} from "@/features/contributors/components/ContributorsSections";

export const metadata: Metadata = {
  title: "Community Contributors",
  description:
    "Built by riders, powered by community. Meet the riders who give back to The Good Biker and find ways to contribute.",
};

export default function ContributorsPage() {
  return (
    <>
      <ContributorsHero />
      <div className="bg-white">
        <Container>
          <ContributorsMeet />
          <ContributorsWays />
        </Container>
      </div>
      <ContributorsMatters />
      <ContributorsCta />
    </>
  );
}
