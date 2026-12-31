import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  MapPinPlus,
  Mountain,
  UsersRound,
  Waypoints,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ScriptNote } from "@/components/shared/ScriptNote";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { citiesImages, citiesStats } from "../../cities-index";

/* ---------- Hero + stats ---------- */

const statIcons: LucideIcon[] = [MapPin, UsersRound, Waypoints, Mountain, UsersRound];

export function CitiesHero() {
  return (
    <>
      <section
        aria-labelledby="cities-title"
        className="relative isolate overflow-hidden bg-[#141a20]"
      >
        <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[64%]">
          <SmartImage
            src={citiesImages.hero}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 64vw, 100vw"
            className="object-cover object-[45%_50%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#141a20_0%,#141a20_32%,rgba(20,26,32,0.6)_40%,rgba(20,26,32,0)_55%,rgba(20,26,32,0)_80%,rgba(20,26,32,0.55)_100%)] max-md:bg-[#141a20]/75" />

        <Container className="flex items-start justify-between gap-8 pt-4 pb-7 md:min-h-[300px]">
          <div>
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2 text-xs font-medium text-white/85">
                <li>
                  <Link href="/" className="hover:text-primary transition-colors">
                    Home
                  </Link>
                </li>
                <ChevronRight className="text-primary size-3.5" aria-hidden />
                <li aria-current="page" className="text-white">
                  Cities
                </li>
              </ol>
            </nav>
            <p className="bg-primary mt-3 inline-block rounded-full px-3 py-0.5 text-sm font-bold text-white uppercase">
              Cities
            </p>
            <h1
              id="cities-title"
              className="font-display mt-2 text-5xl leading-[0.92] font-extrabold text-white uppercase md:text-6xl lg:text-[60px]"
            >
              Find your
              <br />
              <span className="text-primary">riding city.</span>
            </h1>
            <p className="mt-3 max-w-[400px] text-sm leading-snug text-white/95 md:text-base">
              Discover local riders, clubs, rides, events and trails in your city with The Good
              Biker community.
            </p>
          </div>
          <ScriptNote
            lines={["Riders.", "Clubs.", "Rides.", "Cities."]}
            className="mt-8 hidden -rotate-[10deg] text-[34px] text-white lg:block"
          />
        </Container>
      </section>

      <section aria-label="TGB in numbers" className="bg-[#0b1a33]">
        <Container>
          <dl className="grid grid-cols-2 gap-y-5 py-5 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/20">
            {citiesStats.map((s, i) => {
              const Icon = statIcons[i];
              return (
                <div key={s.label} className="flex items-center gap-4 lg:justify-center lg:px-4">
                  <Icon className="size-9 shrink-0 text-white" strokeWidth={1.4} aria-hidden />
                  <div className="flex flex-col-reverse">
                    <dt className="text-sm text-white/90">{s.label}</dt>
                    <dd className="text-lg leading-tight font-bold text-white">{s.value}</dd>
                  </div>
                </div>
              );
            })}
          </dl>
        </Container>
      </section>
    </>
  );
}

/* ---------- City leader / request a city ---------- */

/** Group with a flag: "Become a City Leader" mark. */
function LeaderIcon() {
  return (
    <span className="text-primary relative block size-16 shrink-0" aria-hidden>
      <UsersRound className="absolute bottom-0 left-0 size-16" strokeWidth={1.6} />
      <svg
        viewBox="0 0 24 24"
        className="absolute -top-3 left-5 size-7"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M5 21V4" />
        <path d="M5 4h11l-2.5 3.5L16 11H5" fill="currentColor" />
      </svg>
    </span>
  );
}

export function CitiesJoin() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <section
        aria-labelledby="leader-title"
        className="border-border flex flex-col gap-5 rounded-[8px] border bg-white px-7 py-6 sm:flex-row sm:items-center"
      >
        <LeaderIcon />
        <div className="flex-1">
          <h2 id="leader-title" className="font-display text-ink text-2xl font-bold">
            Become a City Leader
          </h2>
          <p className="text-ink mt-1 max-w-[230px] text-sm leading-snug">
            Lead rides, grow the community and represent TGB in your city.
          </p>
        </div>
        <ButtonLink
          href="/contact"
          size="sm"
          className="bg-primary hover:bg-primary-hover shrink-0 rounded-[6px]"
        >
          Apply Now <ArrowRight />
        </ButtonLink>
      </section>

      <section
        id="request-city"
        aria-labelledby="request-title"
        className="border-border flex scroll-mt-24 flex-col gap-5 rounded-[8px] border bg-white px-7 py-6 sm:flex-row sm:items-center"
      >
        <MapPinPlus className="text-primary size-12 shrink-0" strokeWidth={1.6} aria-hidden />
        <div className="flex-1">
          <h2 id="request-title" className="font-display text-ink text-2xl font-bold">
            Don&apos;t See Your City?
          </h2>
          <p className="text-ink mt-1 text-sm">Tell us where you want TGB next.</p>
        </div>
        <ButtonLink
          href="/contact"
          size="sm"
          variant="outline"
          className="text-ink border-ink/40 shrink-0 rounded-[6px] bg-white"
        >
          Request Your City <ArrowRight />
        </ButtonLink>
      </section>
    </div>
  );
}

/* ---------- Take TGB with you ---------- */

export function CitiesAppBand() {
  return (
    <section
      aria-labelledby="cities-app-title"
      className="relative isolate mt-6 bg-[linear-gradient(180deg,#5a3a24_0%,#2a2a2c_45%,#14181d_100%)]"
    >
      <div className="absolute inset-y-0 left-[44%] -z-10 hidden w-[17%] [mask-image:linear-gradient(90deg,transparent,#000_25%,#000_75%,transparent)] lg:block">
        <SmartImage
          src={citiesImages.appRiders}
          alt=""
          fill
          sizes="17vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="absolute right-[2%] bottom-0 -z-10 hidden aspect-[120/137] h-[calc(100%+1.5rem)] lg:block">
        <SmartImage
          src={citiesImages.appPhone}
          alt=""
          fill
          sizes="140px"
          className="object-contain object-bottom"
        />
      </div>

      <Container className="flex flex-col items-start gap-6 py-7 lg:flex-row lg:items-center lg:justify-between lg:pr-[150px]">
        <div>
          <p className="font-display text-primary text-xl leading-none font-bold uppercase">
            Take TGB with you
          </p>
          <h2
            id="cities-app-title"
            className="font-display mt-1.5 text-4xl leading-none font-extrabold text-white uppercase md:text-[40px]"
          >
            Explore your city on the app.
          </h2>
          <p className="mt-2 text-sm text-white/95">
            Find local rides, join clubs, get event updates and connect with riders near you.
          </p>
        </div>
        <StoreBadges />
      </Container>
    </section>
  );
}
