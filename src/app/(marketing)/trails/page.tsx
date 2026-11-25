import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { statsService } from "@/features/stats/services";
import { TrailsExplorer } from "@/features/trails/components/TrailsExplorer";
import { TrailsHero } from "@/features/trails/components/TrailsHero";

export const metadata: Metadata = {
  title: "Trails",
  description:
    "Explore curated motorcycle routes, scenic highways, mountain passes, coastal roads and city escapes across India.",
  // Demo trails until the routes API is live
  robots: { index: false, follow: false },
};

/** Trails page. Not linked anywhere yet; trail detail links open the app download popup. */
export default async function TrailsPage() {
  const stats = await statsService.getHomeStats();
  return (
    <>
      <TrailsHero stats={stats} />
      <Container>
        <TrailsExplorer />
      </Container>
    </>
  );
}
