import Link from "next/link";
import { ArrowRight, CalendarDays, MapPin, ShieldCheck, Users, type LucideIcon } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ScriptNote, Swoosh } from "@/components/shared/ScriptNote";
import { SmartImage } from "@/components/shared/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { INDIA } from "@/features/riders/components/profile/IndiaRideMap";
import type { HomeStats } from "@/features/stats/schemas";
import { formatCompact } from "@/lib/format";
import { eventCities, eventsImages, highlights, moments } from "../../events-page";

/* ---------- Hero ---------- */

export function EventsHero() {
  return (
    <section aria-labelledby="events-title" className="bg-deep relative isolate overflow-hidden">
      <SmartImage src={eventsImages.hero} alt="" fill priority sizes="100vw" className="-z-20 object-cover object-[60%_50%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,26,34,0.94)_0%,rgba(15,26,34,0.75)_40%,rgba(15,26,34,0.25)_75%,rgba(15,26,34,0.4)_100%)]" />

      <Container className="flex items-start justify-between gap-8 pt-14 pb-28 md:pb-32 lg:pt-16">
        <div>
          <p className="text-primary text-xs font-bold tracking-[0.18em] uppercase">Events</p>
          <h1 id="events-title" className="font-display mt-4 text-5xl leading-[0.9] font-extrabold text-white uppercase md:text-7xl lg:text-[84px]">
            More than rides.
            <br />
            <span className="text-primary">Real connections.</span>
          </h1>
          <p className="mt-6 max-w-[500px] text-base leading-relaxed text-white/85 md:text-lg">
            Explore motorcycle events, meet fellow riders, join club rides, attend festivals and be part of
            unforgettable experiences — on and off the road.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="#featured-events" size="lg">
              Explore Events <ArrowRight />
            </ButtonLink>
            {/* Listing an event needs an account: app download popup */}
            <AppPromptZone className="inline-flex">
              <ButtonLink href="/events/new" size="lg" variant="outline-light">
                Add Your Event
              </ButtonLink>
            </AppPromptZone>
          </div>
        </div>
        <ScriptNote
          lines={["People", "Roads", "Stories", "Always."]}
          className="mt-24 hidden -rotate-[14deg] text-[38px] text-white lg:block"
        />
      </Container>
    </section>
  );
}

/* ---------- Gear banner ---------- */

export function EventsGearBanner() {
  return (
    <Container>
      <section aria-labelledby="gear-title" className="bg-deep rounded-card relative isolate flex flex-col gap-6 overflow-hidden px-6 py-7 md:flex-row md:items-center md:px-10">
        <div className="absolute inset-y-0 left-0 -z-10 w-full md:w-[45%]">
          <SmartImage src={eventsImages.gear} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover object-[30%_40%]" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,26,34,0.5)_0%,#0f1a22_95%)] max-md:bg-deep/80" />
        </div>
        <p className="font-display shrink-0 text-3xl leading-none font-extrabold text-white uppercase italic md:w-[260px]" aria-hidden>
          TGB <span className="text-primary">Marketplace</span>
          <span className="mt-1 block text-sm font-bold tracking-[0.2em] text-white/80 not-italic">Ride bolder</span>
        </p>
        <div className="flex-1">
          <h2 id="gear-title" className="font-display text-3xl leading-[0.95] font-extrabold text-white uppercase md:text-4xl">
            Gear up
            <br />
            for <span className="text-primary">every journey</span>
          </h2>
          <p className="text-deep-text mt-2 text-sm">Helmets. Jackets. Gloves. Built for what moves you.</p>
        </div>
        {/* Marketplace isn't built yet: app download popup */}
        <AppPromptZone className="inline-flex shrink-0">
          <ButtonLink href="/marketplace" variant="outline-light" size="lg" className="border-primary">
            Explore Collection <ArrowRight />
          </ButtonLink>
        </AppPromptZone>
      </section>
    </Container>
  );
}

/* ---------- Upcoming highlights + map ---------- */

export function EventsHighlights({ stats }: { stats: HomeStats }) {
  return (
    <section aria-labelledby="highlights-title" className="py-12 md:py-14">
      <Container>
        <div className="bg-deep rounded-card grid overflow-hidden lg:grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)]">
          <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)] md:p-10">
            <div>
              <h2 id="highlights-title" className="font-display text-4xl leading-[0.95] font-extrabold text-white uppercase md:text-5xl">
                Upcoming
                <br />
                <span className="text-primary">Highlights</span>
              </h2>
              <p className="text-deep-text mt-4 max-w-[240px] text-base">Mark your calendar for unmissable events.</p>
              <AppPromptZone className="mt-7 inline-flex">
                <ButtonLink href="/events?view=all">View All Events</ButtonLink>
              </AppPromptZone>
            </div>
            <ol className="divide-y divide-white/10">
              {highlights.map((h) => (
                <li key={h.title} className="flex items-center gap-5 py-3.5 first:pt-0 last:pb-0">
                  <span className="w-10 shrink-0 text-center text-white">
                    <span className="block text-[11px] font-semibold uppercase">{h.month}</span>
                    <span className="font-display block text-2xl leading-none font-bold">{h.day}</span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-white">{h.title}</p>
                    <p className="text-deep-text mt-0.5 flex items-center gap-1 text-xs">
                      <MapPin className="size-3" aria-hidden /> {h.location}
                    </p>
                  </div>
                  <span className="text-primary shrink-0 rounded-full bg-white/10 px-3 py-1 text-[10px] font-bold uppercase">{h.tag}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="relative border-t border-white/10 bg-[#0b141a] p-6 md:p-8 lg:border-t-0 lg:border-l">
            <h2 className="font-display text-2xl font-bold text-white uppercase">Events Across India</h2>
            <p className="text-deep-text mt-1 text-sm">Rides. Rallies. Meetups. Near you.</p>
            <div className="mt-4 flex items-end gap-4">
              <p className="rounded-card shrink-0 border border-white/15 px-5 py-4 text-white">
                <span className="font-display text-primary block text-3xl leading-none font-bold">{formatCompact(stats.events)}+</span>
                <span className="mt-1 block text-sm">Events Hosted</span>
              </p>
              <svg viewBox="-6 -4 308 304" className="ml-auto w-full max-w-[220px]" role="img" aria-label={`Map of India with event cities marked`}>
                <path d={INDIA} fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.35)" strokeWidth="1.2" strokeLinejoin="round" />
                {eventCities.map(([x, y]) => (
                  <g key={`${x}-${y}`}>
                    <circle cx={x} cy={y} r="7" fill="#ff7723" opacity="0.25" />
                    <circle cx={x} cy={y} r="3" fill="#ff7723" />
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Moments ---------- */

export function EventsMoments() {
  return (
    <section aria-labelledby="moments-title" className="pb-12 md:pb-16">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="moments-title" className="font-jakarta text-ink text-2xl font-semibold">
              Moments That Matter
            </h2>
            <p className="mt-1 text-sm">Real riders. Real events. Real stories.</p>
          </div>
          <AppPromptZone className="inline-flex">
            <Link href="/events?view=gallery" className="group text-secondary hover:text-primary inline-flex items-center gap-1.5 text-sm font-semibold">
              View Gallery
              <ArrowRight className="text-primary size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </AppPromptZone>
        </div>
        <ul className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {moments.map((m) => (
            <li key={m.src} className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
              <SmartImage src={m.src} alt={m.alt} fill sizes="(min-width: 1024px) 16vw, 50vw" className="object-cover transition-transform duration-500 hover:scale-105" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Organize ---------- */

export function EventsOrganize({ stats }: { stats: HomeStats }) {
  const items: { value: string; label: string; icon: LucideIcon }[] = [
    { value: `${formatCompact(stats.riders)}+`, label: "Riders in the Community", icon: Users },
    { value: `${formatCompact(stats.events)}+`, label: "Events Hosted", icon: CalendarDays },
    { value: `${formatCompact(stats.cities)}+`, label: "Cities Covered", icon: MapPin },
    { value: "Real People", label: "Real Experiences", icon: ShieldCheck },
  ];

  return (
    <section aria-labelledby="organize-title" className="bg-deep relative isolate overflow-hidden">
      <SmartImage src={eventsImages.organize} alt="" fill sizes="100vw" className="-z-20 object-cover object-[60%_50%]" />
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,26,34,0.95)_0%,rgba(15,26,34,0.75)_45%,rgba(15,26,34,0.35)_100%)]" />

      <Container className="flex items-start justify-between gap-8 py-14 md:py-16">
        <div>
          <p className="text-primary flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase">
            <span className="bg-primary h-0.5 w-8" aria-hidden /> Organize an event
          </p>
          <h2 id="organize-title" className="font-display mt-4 text-5xl leading-[0.9] font-extrabold text-white uppercase md:text-6xl">
            Bring riders <span className="text-primary">together.</span>
          </h2>
          <p className="mt-4 max-w-[460px] text-base text-white/85">List your event on TGB and reach passionate riders across India.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AppPromptZone className="inline-flex">
              <ButtonLink href="/events/new" size="lg">
                List Your Event <ArrowRight />
              </ButtonLink>
            </AppPromptZone>
            <ButtonLink href="/partnership" size="lg" variant="outline-light">
              Learn More
            </ButtonLink>
          </div>
        </div>
        <ScriptNote lines={["Bigger", "Rides", "Brighter", "Communities."]} className="hidden -rotate-[8deg] text-[36px] text-white lg:block" />
      </Container>

      <div className="border-t border-white/10 bg-[#0f1a22]/85 backdrop-blur-md">
        <Container className="flex flex-col gap-6 py-6 lg:flex-row lg:items-center lg:justify-between">
          <dl className="grid flex-1 grid-cols-2 gap-6 md:grid-cols-4">
            {items.map(({ value, label, icon: Icon }) => (
              <div key={label} className="flex items-center gap-3.5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 text-white">
                  <Icon className="size-5.5" strokeWidth={1.6} aria-hidden />
                </span>
                <div className="flex flex-col-reverse">
                  <dt className="mt-0.5 text-xs text-white/75">{label}</dt>
                  <dd className="text-lg leading-tight font-semibold text-white">{value}</dd>
                </div>
              </div>
            ))}
          </dl>
          <div className="font-script hidden shrink-0 -rotate-6 text-4xl text-white lg:block" aria-hidden>
            Do The Ride Thing
            <Swoosh className="-mt-1 ml-auto h-4 w-[200px]" />
          </div>
        </Container>
      </div>
    </section>
  );
}
