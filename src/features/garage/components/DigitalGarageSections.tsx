import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  CalendarCheck,
  ChevronRight,
  CircleCheck,
  EllipsisVertical,
  Fuel,
  MessageCircleQuestionMark,
  Plus,
  TriangleAlert,
  Warehouse,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { Container } from "@/components/layout/Container";
import { MotorcycleIcon } from "@/components/shared/MotorcycleIcon";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { formatINR } from "@/lib/format";
import { cn } from "@/lib/utils";
import {
  digitalGarageImages,
  garageBikes,
  garageFaqs,
  lastService,
  renewals,
} from "../digital-garage-page";

type IconType = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

/** Orange icon | blue label, the eyebrow used on every section. */
function Eyebrow({
  icon: Icon,
  children,
  className,
  as: Tag = "p",
  id,
}: {
  icon: IconType;
  children: ReactNode;
  className?: string;
  as?: "p" | "h2";
  id?: string;
}) {
  return (
    <Tag id={id} className={cn("flex items-center gap-3.5", className)}>
      <Icon className="text-primary size-9 shrink-0" strokeWidth={1.8} aria-hidden />
      <span className="h-7 w-px bg-current opacity-40" aria-hidden />
      <span className="font-display text-secondary text-2xl leading-none font-bold uppercase md:text-[28px]">
        {children}
      </span>
    </Tag>
  );
}

const headline = "text-[34px] leading-[1.02] font-extrabold tracking-tight md:text-[44px]";

/* ---------- Hero ---------- */

function MyGarageScreen() {
  return (
    <div className="px-3.5 pt-3">
      <div className="text-ink flex items-center justify-between">
        <ArrowLeft className="size-4" />
        <span className="font-display text-[19px] font-bold">My Garage</span>
        <EllipsisVertical className="size-4" />
      </div>
      <ul className="mt-3 space-y-2.5">
        {garageBikes.map((bike) => (
          <li key={bike.id} className="rounded-[10px] bg-[#f3f4f6] px-2.5 pt-2 pb-1.5">
            <div className="relative aspect-[215/120]">
              <SmartImage
                src={bike.image}
                alt=""
                fill
                sizes="220px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <p className="font-display text-ink mt-1 flex items-center justify-between text-[15px] font-bold">
              {bike.name} <ChevronRight className="size-3.5" />
            </p>
          </li>
        ))}
      </ul>
      <p className="bg-primary font-display mt-3 flex h-9 items-center justify-center gap-1.5 rounded-[8px] text-[16px] font-bold text-white">
        <Plus className="size-4" /> Add bike
      </p>
    </div>
  );
}

export function DigitalGarageHero() {
  return (
    <section aria-labelledby="dg-title" className="relative isolate overflow-hidden bg-[#120e0b]">
      {/* Bike in a dark garage, centred between the copy and the phone */}
      <SmartImage
        src={digitalGarageImages.hero}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-20 object-cover object-[50%_55%]"
      />
      {/* Warm workshop light + dark edges so the copy and phone stay readable */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_35%,rgba(255,150,70,0.28),transparent_55%),linear-gradient(90deg,rgba(18,14,11,0.95)_0%,rgba(18,14,11,0.8)_28%,rgba(18,14,11,0.15)_48%,rgba(18,14,11,0.15)_62%,rgba(18,14,11,0.8)_80%,rgba(18,14,11,0.92)_100%)] max-lg:bg-[#120e0b]/80" />

      <Container className="grid items-center gap-10 py-12 lg:min-h-[620px] lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)_320px] lg:py-10">
        <div>
          <nav aria-label="Breadcrumb">
            <ol className="font-display flex items-center gap-1.5 text-lg font-semibold text-white uppercase">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li>
                <Link href="/download" className="hover:text-primary transition-colors">
                  App
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li aria-current="page">Digital Garage</li>
            </ol>
          </nav>
          <Eyebrow icon={Warehouse} className="mt-4 text-white">
            Digital Motorcycle Garage
          </Eyebrow>
          <h1
            id="dg-title"
            className="font-display mt-3 text-6xl leading-[0.9] font-extrabold text-white uppercase md:text-7xl lg:text-[76px]"
          >
            Your bikes.
            <br />
            <span className="text-primary">One garage.</span>
          </h1>
          <p className="mt-5 max-w-[360px] text-lg leading-snug text-white/95 md:text-xl">
            Keep service records and renewal dates together for every motorcycle.
          </p>
          <StoreBadges className="mt-7" />
        </div>

        <div className="hidden lg:block" aria-hidden />

        <PhoneFrame className="mx-auto w-[290px] max-w-full rounded-[40px] p-[7px] ring-2 ring-white/30 lg:mr-0">
          <MyGarageScreen />
        </PhoneFrame>
      </Container>
    </section>
  );
}

/* ---------- Service history ---------- */

export function DigitalGarageService() {
  const { bike, date, odometerKm, work, totalCost } = lastService;
  return (
    <section aria-labelledby="service-title" className="bg-white py-10 md:py-12">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <Eyebrow icon={Wrench}>Service history</Eyebrow>
          <h2 id="service-title" className={cn(headline, "mt-5")}>
            When was my
            <br />
            last service?
          </h2>
          <p className="text-ink mt-4 max-w-[340px] text-lg leading-snug">
            Log the date, odometer reading, cost and parts replaced for each bike.
          </p>
        </div>

        <article
          aria-label={`Last service for ${bike.name}`}
          className="border-border grid overflow-hidden rounded-[12px] border bg-white shadow-[0_6px_20px_rgba(17,20,24,0.06)] sm:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]"
        >
          <div className="flex flex-col px-5 py-4">
            <div className="border-border flex items-center gap-4 border-b pb-3">
              <div className="relative aspect-[215/140] w-24 shrink-0">
                <SmartImage src={bike.image} alt="" fill sizes="96px" className="object-contain" />
              </div>
              <div>
                <h3 className="font-display text-ink text-2xl leading-tight font-bold">
                  {bike.name}
                </h3>
                <p className="text-ink mt-0.5 text-[15px]">
                  {date} • {odometerKm.toLocaleString("en-IN")} km
                </p>
              </div>
            </div>
            <ul className="border-border space-y-2 border-b py-3.5">
              {work.map((w) => (
                <li key={w} className="text-ink flex items-center gap-3 text-[17px]">
                  <CircleCheck className="size-6 shrink-0 fill-[#22a447] text-white" aria-hidden />
                  {w}
                </li>
              ))}
            </ul>
            <p className="font-display text-ink mt-auto flex items-center justify-between pt-3 text-2xl font-bold">
              Total cost <span className="text-[28px]">{formatINR(totalCost)}</span>
            </p>
          </div>
          <div className="relative min-h-[220px]">
            <SmartImage
              src={digitalGarageImages.mechanic}
              alt="Mechanic servicing a motorcycle engine"
              fill
              sizes="(min-width: 1024px) 22vw, (min-width: 640px) 40vw, 100vw"
              className="object-cover object-top"
            />
          </div>
        </article>
      </Container>
    </section>
  );
}

/* ---------- Renewal alerts ---------- */

export function DigitalGarageRenewals() {
  return (
    <section aria-labelledby="renewals-title" className="bg-[#0b1a33] py-7 md:py-6">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:gap-12">
        <div className="order-2 rounded-[14px] bg-white px-5 pt-4 pb-2 lg:order-1">
          <h3 className="text-ink text-[26px] font-bold tracking-tight">Renewal reminders</h3>
          <ul className="divide-border border-border mt-2 divide-y border-t">
            {renewals.map((r) => (
              <li key={r.id} className="flex items-center gap-5 py-2.5">
                <span className="bg-secondary-tint grid size-11 shrink-0 place-items-center rounded-[8px]">
                  <CalendarCheck className="text-secondary size-6" strokeWidth={1.8} aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-ink text-xl leading-tight font-bold">{r.title}</p>
                  <p className="text-ink text-[15px]">{r.due}</p>
                </div>
                <Bell
                  className="text-primary size-7 shrink-0"
                  strokeWidth={1.8}
                  aria-label="Reminder set"
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="order-1 lg:order-2">
          <Eyebrow icon={Bell} className="text-white">
            Renewal alerts
          </Eyebrow>
          <h2 id="renewals-title" className={cn(headline, "mt-4 text-white")}>
            What&apos;s due next?
          </h2>
          <p className="mt-3 max-w-[460px] text-xl leading-snug text-white/95">
            Set a reminder before your PUC, insurance policy or registration expires.
          </p>
          {/* Reminders live in the app: app download popup */}
          <AppPromptZone className="mt-6 inline-flex">
            <ButtonLink
              href="/download"
              className="bg-primary hover:bg-primary-hover font-display h-13 rounded-[10px] px-10 text-2xl"
            >
              Set a reminder
            </ButtonLink>
          </AppPromptZone>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Multiple bikes ---------- */

const statusTone = {
  due: {
    className: "bg-[#fdf0c2]",
    icon: TriangleAlert,
    iconClass: "fill-[#f5b301] text-[#7a5600]",
  },
  ok: { className: "bg-[#c9efc9]", icon: CircleCheck, iconClass: "fill-[#22a447] text-white" },
} as const;

export function DigitalGarageBikes() {
  return (
    <section aria-labelledby="bikes-title" className="bg-white py-6 md:py-5">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <Eyebrow icon={MotorcycleIcon}>Multiple bikes</Eyebrow>
          <h2 id="bikes-title" className={cn(headline, "mt-5")}>
            Which bike needs
            <br />
            attention?
          </h2>
          <p className="text-ink mt-3 max-w-[340px] text-lg leading-snug">
            Switch between bikes to see their service history and upcoming renewals.
          </p>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {garageBikes.map((bike) => {
            const tone = statusTone[bike.status];
            const Icon = tone.icon;
            return (
              <li
                key={bike.id}
                className="border-border flex flex-col items-center rounded-[12px] border bg-[#f7f8fa] px-4 pt-3 pb-4 text-center"
              >
                <div className="relative aspect-[215/140] w-full max-w-[240px]">
                  <SmartImage
                    src={bike.image}
                    alt={bike.name}
                    fill
                    sizes="240px"
                    className="object-contain mix-blend-multiply"
                  />
                </div>
                <h3 className="font-display text-ink mt-1 text-2xl font-bold">{bike.name}</h3>
                <p
                  className={cn(
                    "font-display text-ink mt-2 inline-flex items-center gap-2 rounded-[6px] px-5 py-1 text-xl font-bold",
                    tone.className,
                  )}
                >
                  <Icon className={cn("size-6", tone.iconClass)} aria-hidden />
                  {bike.statusLabel}
                </p>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Fuel economy strip ---------- */

export function DigitalGarageFuelStrip() {
  return (
    <div className="bg-white py-1">
      <Container>
        <aside className="bg-secondary-tint flex flex-col gap-3 rounded-[8px] px-5 py-3.5 sm:flex-row sm:items-center">
          <p className="flex items-center gap-3.5">
            <Fuel className="text-secondary size-9 shrink-0" strokeWidth={1.6} aria-hidden />
            <span className="bg-ink h-7 w-px opacity-40" aria-hidden />
            <span className="font-display text-secondary text-2xl font-bold md:text-[28px]">
              Checking your fuel economy?
            </span>
          </p>
          <Link
            href="/mileage-calculator"
            className="group font-display text-primary hover:text-primary-hover inline-flex items-center gap-1.5 text-2xl font-bold sm:ml-auto md:text-[26px]"
          >
            Open Mileage Calculator
            <ArrowRight
              className="size-6 transition-transform group-hover:translate-x-0.5"
              aria-hidden
            />
          </Link>
        </aside>
      </Container>
    </div>
  );
}

/* ---------- FAQ ---------- */

export function DigitalGarageFaq() {
  return (
    <section aria-labelledby="faq-title" className="bg-[#eef3fb] py-6 md:py-5">
      <Container className="grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.6fr)]">
        <Eyebrow as="h2" id="faq-title" icon={MessageCircleQuestionMark}>
          Riders ask
        </Eyebrow>
        <div className="space-y-2">
          {garageFaqs.map((f) => (
            <details
              key={f.q}
              className="group border-border rounded-[6px] border bg-white open:shadow-[0_4px_14px_rgba(17,20,24,0.06)]"
            >
              <summary className="font-display text-ink flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-1.5 text-xl font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus
                  className="size-6 shrink-0 transition-transform duration-200 group-open:rotate-45"
                  strokeWidth={2}
                  aria-hidden
                />
              </summary>
              <p className="px-5 pb-3 text-[15px] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ---------- Do the Ride Thing ---------- */

export function DigitalGarageRideBand() {
  return (
    <section
      aria-label="Download the app"
      className="relative isolate overflow-hidden bg-[#1d1a1f]"
    >
      <SmartImage
        src={digitalGarageImages.ride}
        alt=""
        fill
        sizes="100vw"
        className="-z-20 object-cover object-[50%_62%]"
      />
      {/* Sunset warmth over the photo, darker on the left behind the tagline */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(255,138,50,0.35)_0%,rgba(255,138,50,0)_45%),linear-gradient(90deg,rgba(15,26,34,0.85)_0%,rgba(15,26,34,0.6)_40%,rgba(15,26,34,0.1)_70%,rgba(15,26,34,0)_100%)]" />

      <Container className="flex flex-col items-start gap-5 py-10 md:flex-row md:items-center md:py-12">
        <p className="font-display text-5xl leading-none font-extrabold tracking-tight text-white italic drop-shadow md:text-6xl">
          Do the Ride Thing<sup className="text-2xl">®</sup>
        </p>
        <span className="hidden h-14 w-px bg-white/70 md:block" aria-hidden />
        <StoreBadges />
      </Container>
    </section>
  );
}
