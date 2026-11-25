import type { Metadata } from "next";
import { eventCategories, showcaseEvents } from "@/features/events/events-page";
import { EventsShowcase } from "@/features/events/components/page/EventsShowcase";
import {
  EventsGearBanner,
  EventsHero,
  EventsHighlights,
  EventsMoments,
  EventsOrganize,
} from "@/features/events/components/page/EventsSections";
import { statsService } from "@/features/stats/services";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore motorcycle events, meet fellow riders, join club rides, attend festivals and be part of unforgettable experiences.",
};

/** Events page. Event detail pages aren't built yet, so event links open the app download popup. */
export default async function EventsPage() {
  const stats = await statsService.getHomeStats();
  return (
    <>
      <EventsHero />
      <EventsShowcase categories={eventCategories} events={showcaseEvents} />
      <EventsGearBanner />
      <EventsHighlights stats={stats} />
      <EventsMoments />
      <EventsOrganize stats={stats} />
    </>
  );
}
