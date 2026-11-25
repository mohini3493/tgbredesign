"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bike,
  CalendarDays,
  Flag,
  GraduationCap,
  HandHeart,
  MapPin,
  Tag,
  Tent,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { Container } from "@/components/layout/Container";
import { SmartImage } from "@/components/shared/SmartImage";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { cn } from "@/lib/utils";
import type { EventCategory, ShowcaseEvent } from "../../events-page";

const categoryIcons: Record<string, LucideIcon> = {
  all: CalendarDays,
  rides: Bike,
  track: Flag,
  festivals: Tent,
  club: UsersRound,
  brand: Tag,
  training: GraduationCap,
  charity: HandHeart,
};

const SHOWN = 4;

/** Category bar (overlapping the hero) and the featured events it filters. */
export function EventsShowcase({ categories, events }: { categories: EventCategory[]; events: ShowcaseEvent[] }) {
  const [active, setActive] = useState("all");
  const matching = active === "all" ? events : events.filter((e) => e.category === active);
  const label = categories.find((c) => c.id === active)?.label ?? "All Events";

  return (
    <>
      <Container className="relative z-10 -mt-12 md:-mt-16">
        <div
          role="group"
          aria-label="Event categories"
          className="bg-deep rounded-card no-scrollbar flex gap-2 overflow-x-auto border border-white/10 p-3 shadow-[0_20px_50px_rgba(17,20,24,0.3)] lg:grid lg:grid-cols-8"
        >
          {categories.map((c) => {
            const Icon = categoryIcons[c.id] ?? CalendarDays;
            const selected = c.id === active;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(c.id)}
                className={cn(
                  "flex min-w-[112px] shrink-0 flex-col items-center justify-center gap-2 rounded-[12px] border px-3 py-4 text-center text-xs font-semibold text-white transition-colors md:text-sm",
                  selected ? "border-primary bg-primary/10" : "border-transparent hover:bg-white/5",
                )}
              >
                <Icon className={cn("size-6", selected ? "text-primary" : "text-white")} strokeWidth={1.5} aria-hidden />
                {c.label}
              </button>
            );
          })}
        </div>
      </Container>

      <section id="featured-events" aria-labelledby="featured-title" className="scroll-mt-24 py-12 md:py-14">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-primary text-xs font-bold tracking-[0.18em] uppercase">
                {active === "all" ? "Featured events" : label}
              </p>
              <h2 id="featured-title" className="font-jakarta text-ink mt-2 text-3xl font-semibold tracking-[-0.02em] md:text-[40px]">
                Experiences Worth The Miles.
              </h2>
            </div>
            <AppPromptZone className="inline-flex">
              <Link href="/events?view=all" className="group text-secondary hover:text-primary inline-flex items-center gap-1.5 text-sm font-semibold">
                View All Events
                <ArrowRight className="text-primary size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </AppPromptZone>
          </div>

          {/* Event pages aren't built yet: cards open the app download popup */}
          <AppPromptZone>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4" aria-live="polite">
              {matching.slice(0, SHOWN).map((e) => (
                <EventTile key={e.id} event={e} />
              ))}
            </ul>
          </AppPromptZone>
        </Container>
      </section>
    </>
  );
}

function EventTile({ event }: { event: ShowcaseEvent }) {
  return (
    <li className="rounded-card border-border shadow-card hover:shadow-card-hover group relative flex flex-col overflow-hidden border bg-white transition duration-300 hover:-translate-y-0.5">
      <div className="relative h-44">
        <SmartImage src={event.image} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <span className="shadow-card absolute top-3 left-3 w-12 overflow-hidden rounded-[10px] bg-white text-center">
          <span className="bg-primary block py-0.5 text-[10px] font-bold text-white uppercase">{event.date.month}</span>
          <span className="font-display text-ink block py-0.5 text-xl leading-tight font-bold">{event.date.day}</span>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <span className="bg-secondary-tint text-secondary w-fit rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase">{event.tag}</span>
        <h3 className="font-jakarta text-ink mt-2.5 text-lg font-semibold">
          <Link href="/events?view=all" className="after:absolute after:inset-0">
            {event.title}
          </Link>
        </h3>
        <p className="text-muted mt-1 flex items-center gap-1.5 text-xs">
          <MapPin className="size-3.5 shrink-0" aria-hidden /> {event.location}
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <div className="flex items-center gap-2">
            <span className="flex">
              {event.avatars.map((src, i) => (
                <span key={src} className={cn("relative size-7 overflow-hidden rounded-full ring-2 ring-white", i > 0 && "-ml-2")}>
                  <SmartImage src={src} alt="" fill sizes="28px" className="object-cover" />
                </span>
              ))}
            </span>
            <span className="text-ink bg-page rounded-full px-2 py-0.5 text-xs font-semibold">+{event.going - event.avatars.length}</span>
            <span className="text-muted text-xs">{event.going} going</span>
          </div>
          <span
            className="border-border text-ink group-hover:border-primary group-hover:bg-primary grid size-8 shrink-0 place-items-center rounded-full border transition-colors group-hover:text-white"
            aria-hidden
          >
            <ArrowRight className="size-4" />
          </span>
        </div>
      </div>
    </li>
  );
}
