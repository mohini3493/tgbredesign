import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  ChartNoAxesColumn,
  Check,
  ChevronRight,
  History,
  Info,
  Layers,
  Lock,
  MapPin,
  Settings,
  TriangleAlert,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MotorcycleIcon } from "@/components/shared/MotorcycleIcon";
import { ScriptNote } from "@/components/shared/ScriptNote";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { featuredBike, garageFeatures, garageImages, overviewTopics } from "../garage-page";

/* ---------- Hero ---------- */

export function GarageHero() {
  return (
    <section aria-labelledby="garage-title" className="bg-deep relative isolate overflow-hidden">
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[64%]">
        <SmartImage
          src={garageImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 64vw, 100vw"
          className="object-cover object-[30%_50%]"
        />
      </div>
      <div className="max-md:bg-deep/75 absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0f1a22_0%,#0f1a22_34%,rgba(15,26,34,0.55)_46%,rgba(15,26,34,0)_62%)]" />

      <Container className="flex items-start justify-between gap-8 pt-5 pb-10 lg:pb-12">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-2 text-xs font-medium text-white/85">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <ChevronRight className="text-primary size-3.5" aria-hidden />
              <li>
                <Link href="/search" className="hover:text-primary transition-colors">
                  Explore
                </Link>
              </li>
              <ChevronRight className="text-primary size-3.5" aria-hidden />
              <li aria-current="page" className="text-white">
                Garage
              </li>
            </ol>
          </nav>
          <p className="bg-primary mt-4 inline-block rounded-[4px] px-2 py-0.5 text-xs font-bold tracking-wide text-white uppercase">
            Bike Garage
          </p>
          <h1
            id="garage-title"
            className="font-display mt-2 text-5xl leading-[0.92] font-extrabold text-white uppercase md:text-6xl lg:text-[64px]"
          >
            Know your bike.
            <br />
            <span className="text-primary">Ride better.</span>
          </h1>
          <p className="mt-4 max-w-[480px] text-sm leading-relaxed text-white/90 md:text-base">
            Explore bikes, understand key details, and keep your machine in top shape.
          </p>
          <ButtonLink
            href="#explore-title"
            className="bg-primary hover:bg-primary-hover mt-5 rounded-[6px]"
          >
            Explore Bikes <ArrowRight />
          </ButtonLink>
        </div>
        <ScriptNote
          lines={["Know.", "Maintain.", "Ride."]}
          className="mt-14 hidden -rotate-[10deg] text-[36px] text-white lg:block"
        />
      </Container>
    </section>
  );
}

/* ---------- Featured bike + overview ---------- */

const overviewIcons: Record<(typeof overviewTopics)[number]["id"], LucideIcon> = {
  specs: Settings,
  usage: MapPin,
  issues: TriangleAlert,
  maintenance: Wrench,
};

export function GarageFeatured() {
  return (
    <section
      aria-label="Featured motorcycle"
      className="grid gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
    >
      <AppPromptZone className="bg-deep group relative isolate min-h-[210px] overflow-hidden rounded-[10px]">
        <SmartImage
          src={featuredBike.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="-z-20 object-cover object-[70%_50%] transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,26,34,0.85)_0%,rgba(15,26,34,0.45)_45%,rgba(15,26,34,0)_75%)]" />
        <span className="bg-primary absolute top-3 left-0 rounded-r-[6px] px-4 py-1.5 text-xs font-bold text-white uppercase">
          Featured Motorcycle
        </span>
        <div className="absolute inset-x-0 bottom-0 max-w-[360px] p-5 md:p-6">
          <h2 className="font-display text-3xl leading-[0.95] font-extrabold text-white uppercase md:text-[34px]">
            <Link href={`/garage/${featuredBike.id}`} className="after:absolute after:inset-0">
              {featuredBike.name}
            </Link>
          </h2>
          <p className="mt-2 text-xs leading-snug text-white/90">{featuredBike.description}</p>
        </div>
      </AppPromptZone>

      <div className="border-border rounded-[10px] border bg-white p-2.5">
        <h2 className="font-display text-ink flex items-center gap-2 px-2 pt-1.5 pb-1 text-xl font-bold uppercase">
          <Info className="size-5" aria-hidden /> Overview
        </h2>
        <AppPromptZone>
          <ul className="divide-border divide-y">
            {overviewTopics.map((t) => {
              const Icon = overviewIcons[t.id];
              return (
                <li key={t.id}>
                  <Link
                    href={`/garage/${featuredBike.id}#${t.id}`}
                    className="group hover:bg-page flex items-center gap-4 rounded-[6px] px-2 py-2 transition-colors"
                  >
                    <Icon className="text-ink size-6 shrink-0" strokeWidth={1.6} aria-hidden />
                    <span className="min-w-0 flex-1">
                      <span className="text-ink block text-sm font-semibold">{t.title}</span>
                      <span className="text-body block text-xs">{t.text}</span>
                    </span>
                    <ChevronRight
                      className="text-ink group-hover:text-primary size-5 shrink-0 transition-colors"
                      aria-hidden
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </AppPromptZone>
      </div>
    </section>
  );
}

/* ---------- Digital garage ---------- */

const featureIcons: Record<
  (typeof garageFeatures)[number]["id"],
  LucideIcon | typeof MotorcycleIcon
> = {
  add: MotorcycleIcon,
  service: CalendarCheck,
  stats: ChartNoAxesColumn,
  history: Layers,
};

function GarageScreen() {
  const rows: { icon: LucideIcon; label: string }[] = [
    { icon: BellRing, label: "Service Reminders" },
    { icon: ChartNoAxesColumn, label: "Ride Stats" },
    { icon: History, label: "Ownership History" },
  ];
  return (
    <div className="px-3 pt-2">
      <p className="font-display text-center text-[12px] leading-[0.85] font-extrabold uppercase">
        <span className="text-secondary block">The</span>
        <span className="text-secondary block">Good</span>
        <span className="text-primary block">Biker</span>
      </p>
      <p className="mt-2 text-[10px] font-bold">My Garage</p>
      <div className="border-border mt-2 flex items-center gap-2 rounded-lg border p-1.5">
        <div className="relative h-8 w-12 shrink-0 overflow-hidden rounded">
          <SmartImage src={featuredBike.image} alt="" fill sizes="48px" className="object-cover" />
        </div>
        <div>
          <p className="text-[8px] font-bold">Himalayan 450</p>
          <p className="bg-secondary-tint text-secondary mt-0.5 inline-flex items-center gap-0.5 rounded-full px-1.5 text-[6px] font-semibold">
            <Check className="size-2" /> Added
          </p>
        </div>
      </div>
      <ul className="mt-2 space-y-1.5">
        {rows.map(({ icon: Icon, label }) => (
          <li
            key={label}
            className="border-border flex items-center gap-1.5 rounded-md border px-1.5 py-1.5 text-[7px] font-medium"
          >
            <Icon className="size-2.5" /> {label}
            <ChevronRight className="ml-auto size-2.5" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export function GarageDigital() {
  return (
    <section
      aria-labelledby="digital-title"
      className="grid items-end gap-6 md:grid-cols-[200px_minmax(0,1fr)] lg:grid-cols-[230px_minmax(0,1fr)]"
    >
      <div className="relative mx-auto hidden h-[190px] w-[150px] overflow-hidden md:block">
        <PhoneFrame className="absolute top-1 left-2 w-[140px] -rotate-[4deg]">
          <GarageScreen />
        </PhoneFrame>
      </div>

      <div className="pb-1">
        <h2 id="digital-title" className="flex items-center gap-3">
          <Warehouse className="text-primary size-8" strokeWidth={2} aria-hidden />
          <span className="font-display text-ink text-3xl leading-none font-bold uppercase md:text-[34px]">
            Your Digital Garage
          </span>
        </h2>
        <p className="text-ink mt-2 text-xs md:ml-11">
          Keep your bike&apos;s details, service records and ride insights in one place.
        </p>

        <ul className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {garageFeatures.map((f) => {
            const Icon = featureIcons[f.id];
            return (
              <li
                key={f.id}
                className="border-border relative rounded-[6px] border bg-white px-4 py-3"
              >
                <Lock
                  className="text-ink absolute top-2.5 right-3 size-4"
                  aria-label="In the app"
                />
                <Icon className="text-ink size-7" strokeWidth={1.6} aria-hidden />
                <h3 className="font-display text-ink mt-1.5 text-xl leading-tight font-bold">
                  {f.title}
                </h3>
                <p className="text-body mt-0.5 max-w-[190px] text-sm leading-snug">{f.text}</p>
              </li>
            );
          })}
        </ul>

        {/* The garage lives in the app: its feature page has the store links */}
        <AppPromptZone className="mt-3 inline-flex">
          <ButtonLink
            href="/digital-garage"
            className="bg-primary hover:bg-primary-hover rounded-[4px]"
          >
            Open Garage in App <ArrowRight />
          </ButtonLink>
        </AppPromptZone>
      </div>
    </section>
  );
}

/* ---------- Sponsored gear banner ---------- */

export function GarageGearBanner() {
  return (
    <section
      aria-labelledby="gear-title"
      className="bg-deep relative isolate overflow-hidden rounded-[10px] px-5 py-5 md:pl-[13%]"
    >
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[56%]">
        <SmartImage
          src={garageImages.gear}
          alt=""
          fill
          sizes="(min-width: 768px) 56vw, 100vw"
          className="object-cover object-[40%_60%]"
        />
      </div>
      <div className="max-md:bg-deep/80 absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0f1a22_0%,#0f1a22_44%,rgba(15,26,34,0.5)_52%,rgba(15,26,34,0)_66%)]" />
      <span className="text-ink absolute top-2.5 left-5 inline-flex items-center gap-1 rounded-[4px] bg-white px-2 py-0.5 text-[11px] font-medium">
        <Info className="size-3" aria-hidden /> Sponsored
      </span>
      <div className="mt-6 md:mt-0">
        <h2
          id="gear-title"
          className="font-display text-3xl leading-none font-extrabold text-white uppercase"
        >
          Ride Ready Gear
        </h2>
        <p className="mt-1 text-sm text-white/90">
          Helmets, jackets, gloves and more for every kind of ride.
        </p>
        <AppPromptZone className="mt-1 inline-flex">
          <Link
            href="/marketplace"
            className="group text-primary inline-flex items-center gap-1.5 text-sm font-bold"
          >
            Explore Gear
            <ArrowRight
              className="size-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </AppPromptZone>
      </div>
    </section>
  );
}

/* ---------- Ready to ride ---------- */

export function GarageReadyToRide() {
  return (
    <section aria-labelledby="ready-title" className="bg-deep relative isolate overflow-hidden">
      <SmartImage
        src={garageImages.cta}
        alt=""
        fill
        sizes="100vw"
        className="-z-30 scale-110 object-cover object-[50%_40%] blur-md"
      />
      <div className="absolute inset-y-0 left-1/2 -z-20 hidden w-[min(44%,640px)] -translate-x-[28%] [mask-image:linear-gradient(90deg,transparent,#000_22%,#000_78%,transparent)] md:block">
        <SmartImage
          src={garageImages.cta}
          alt=""
          fill
          sizes="44vw"
          className="object-cover object-[50%_60%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,26,34,0.8)_0%,rgba(15,26,34,0.35)_35%,rgba(15,26,34,0.1)_60%,rgba(15,26,34,0.45)_100%)]" />

      <Container className="flex flex-col items-start justify-between gap-6 py-4 md:flex-row md:items-center">
        <div>
          <p className="font-display text-primary text-xl leading-none font-bold uppercase">
            Ready to ride?
          </p>
          <h2
            id="ready-title"
            className="font-display mt-1 text-3xl leading-none font-extrabold text-white uppercase md:text-[34px]"
          >
            Your bike. Your journey.
          </h2>
          <p className="mt-2 text-xs text-white/90">
            Take full control of your motorcycle with The Good Biker&apos;s digital garage.
          </p>
        </div>
        <div className="flex flex-col items-center gap-2">
          <span
            className="bg-primary grid size-8 place-items-center rounded-full text-white"
            aria-hidden
          >
            <MotorcycleIcon className="size-5" />
          </span>
          <StoreBadges />
        </div>
      </Container>
    </section>
  );
}
