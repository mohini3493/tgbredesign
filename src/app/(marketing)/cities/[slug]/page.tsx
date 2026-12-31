import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { ComingSoon } from "@/components/shared/ComingSoon";
import { cityGuides, guideCities } from "@/features/cities/city-guide";
import {
  CityBar,
  CityCommunity,
  CityCta,
  CityEvents,
  CityHero,
  CityStores,
  CityTrails,
} from "@/features/cities/components/guide/CityGuideSections";

type Props = { params: Promise<{ slug: string }> };

/** Cities in the switcher are prerendered; any other slug renders on request. */
export async function generateStaticParams() {
  return guideCities.map(({ slug }) => ({ slug }));
}

const cityName = (slug: string) =>
  cityGuides[slug]?.name ??
  guideCities.find((c) => c.slug === slug)?.name ??
  slug.replace(/-/g, " ").replace(/\b\w/g, (ch) => ch.toUpperCase());

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = cityGuides[slug];
  const name = cityName(slug);
  return {
    title: `Ride ${name}`,
    description: guide
      ? `${guide.tagline} Rides, events, clubs, riders, trails and services in ${name}.`
      : `Rides, clubs and routes in ${name}.`,
    alternates: guide ? { canonical: `/cities/${guide.slug}` } : undefined,
  };
}

/** City guide. Cities without a guide yet show "Coming soon" (never a 404, so existing city links keep working). */
export default async function CityDetailPage({ params }: Props) {
  const { slug } = await params;
  const city = cityGuides[slug];
  if (!city) {
    return (
      <ComingSoon title={`Ride ${cityName(slug)}`} description="This city guide is coming soon." />
    );
  }

  return (
    <>
      <CityHero city={city} />
      <CityBar city={city} />
      <Container className="flex flex-col gap-6 py-5">
        <CityEvents city={city} />
        <CityCommunity city={city} />
        <CityTrails city={city} />
        <CityStores city={city} />
      </Container>
      <CityCta city={city} />
    </>
  );
}
