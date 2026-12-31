import Link from "next/link";
import { ArrowLeft, Fuel, Gauge, History, Route, Settings, Zap } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FeatureEyebrow, featureHeadline } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { cn } from "@/lib/utils";
import { calculateMileage, fullTankSteps, mileageImages, sampleInputs } from "../mileage";
import { MileageCalculator } from "./MileageCalculator";

const onDark = "text-white [&>span:last-child]:text-[#4fb3f0]";

/* ---------- Hero + calculator ---------- */

export function MileageHero() {
  return (
    <>
      <section
        aria-labelledby="mileage-title"
        className="relative isolate overflow-hidden bg-[#0c1a2e]"
      >
        <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[62%]">
          <SmartImage
            src={mileageImages.hero}
            alt=""
            fill
            priority
            sizes="(min-width: 768px) 62vw, 100vw"
            className="object-cover object-[60%_40%]"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0c1a2e_0%,#0c1a2e_34%,rgba(12,26,46,0.6)_42%,rgba(12,26,46,0)_56%),linear-gradient(0deg,#fff_0%,rgba(255,255,255,0)_22%)] max-md:bg-[#0c1a2e]/80" />

        <Container className="pt-8 pb-40 md:min-h-[560px]">
          <nav aria-label="Breadcrumb">
            <ol className="font-display flex items-center gap-1.5 text-lg font-semibold text-white uppercase">
              <li>
                <Link href="/" className="hover:text-primary transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li>
                <Link href="/app" className="hover:text-primary transition-colors">
                  App
                </Link>
              </li>
              <li aria-hidden>&gt;</li>
              <li aria-current="page">Mileage Calculator</li>
            </ol>
          </nav>
          <p className="font-display mt-5 text-2xl leading-none font-bold text-[#4fb3f0] uppercase md:text-[27px]">
            Bike mileage calculator
          </p>
          <h1
            id="mileage-title"
            className="font-display mt-3 text-6xl leading-[0.92] font-extrabold text-white uppercase md:text-7xl lg:text-[68px]"
          >
            Every litre
            <br />
            <span className="text-primary italic">counts.</span>
          </h1>
          <p className="mt-5 max-w-[380px] text-xl leading-snug text-white/95">
            Know your bike&apos;s real mileage, fuel costs and cost per kilometre.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <ButtonLink
              href="#calculator"
              className="bg-primary hover:bg-primary-hover font-display h-12 rounded-[8px] border-2 border-white/70 px-6 text-2xl"
            >
              Calculate Mileage
            </ButtonLink>
            <AppPromptZone className="inline-flex">
              <Link
                href="/download"
                className="font-display hover:text-primary text-xl font-semibold text-white underline underline-offset-4"
              >
                Get the app
              </Link>
            </AppPromptZone>
          </div>
        </Container>
      </section>

      <Container className="relative z-10 -mt-32">
        <MileageCalculator />
      </Container>
    </>
  );
}

/* ---------- Fuel cost ---------- */

export function MileageFuelCost() {
  const sample = calculateMileage(
    sampleInputs.distanceKm,
    sampleInputs.fuelL,
    sampleInputs.pricePerL,
  )!;
  const stats = [
    { value: `₹${sample.totalCost!.toLocaleString("en-IN")}`, label: "Total fuel cost" },
    { value: `₹${sample.costPerKm!.toFixed(2)}`, label: "Cost per km" },
  ];
  return (
    <section aria-labelledby="fuel-cost-title" className="bg-white py-8">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)]">
        <div>
          <FeatureEyebrow icon={Fuel}>Fuel cost</FeatureEyebrow>
          <h2 id="fuel-cost-title" className={cn(featureHeadline, "mt-4")}>
            What did the ride
            <br />
            cost?
          </h2>
          <p className="text-ink mt-3 max-w-[330px] text-lg leading-snug">
            Add the price per litre to see your total fuel bill and cost per kilometre.
          </p>
        </div>
        <figure className="overflow-hidden rounded-[12px] border-2 border-[#d6e4f2] bg-white">
          <div className="relative aspect-[465/123]">
            <SmartImage
              src={mileageImages.rideCost}
              alt="Hill road at sunset"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <dl className="grid grid-cols-2 divide-x divide-[#9fb0c2] py-3 text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="font-display text-ink text-2xl">{s.label}</dt>
                <dd className="font-display text-ink text-5xl leading-none font-bold">{s.value}</dd>
              </div>
            ))}
          </dl>
          <figcaption className="sr-only">
            Example: {sampleInputs.distanceKm} km on {sampleInputs.fuelL} L at ₹
            {sampleInputs.pricePerL} per litre.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}

/* ---------- How to measure ---------- */

export function MileageHowTo() {
  return (
    <section aria-labelledby="how-to-title" className="bg-[#0c1a31] py-6">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)]">
        <div className="relative order-2 aspect-[361/179] overflow-hidden rounded-[12px] ring-1 ring-white/40 md:order-1">
          <SmartImage
            src={mileageImages.tripMeter}
            alt="Motorcycle trip meter reading 240 km at a fuel station"
            fill
            sizes="(min-width: 768px) 48vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="order-1 md:order-2">
          <FeatureEyebrow icon={Gauge} className={onDark}>
            How to measure
          </FeatureEyebrow>
          <h2 id="how-to-title" className={cn(featureHeadline, "mt-4 text-white md:text-[40px]")}>
            Try the full-tank method.
          </h2>
          <ol className="mt-3 list-decimal space-y-1 pl-6 text-xl text-white/95 marker:text-white">
            {fullTankSteps.map((s) => (
              <li key={s} className="pl-1">
                {s}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Mileage history ---------- */

function MileageAppScreen() {
  const fields = [
    { icon: Route, label: "Travel km", unit: "KM" },
    { icon: Fuel, label: "Total fuel", unit: "Ltr" },
    { icon: Gauge, label: "Fuel price · per ltr · optional", unit: "₹" },
  ];
  return (
    <div className="bg-[#f4f6f9] px-3 pt-2 pb-4">
      <div className="text-ink flex items-center justify-between py-1.5">
        <ArrowLeft className="size-4" />
        <span className="text-[11px] font-bold">Mileage Calculator</span>
        <Settings className="size-4" />
      </div>
      <div className="mt-2 flex gap-2 rounded-[12px] bg-[#1a7fe0] p-3 text-white">
        <span className="grid size-7 shrink-0 place-items-center rounded-full bg-white/25">
          <Fuel className="size-3.5" />
        </span>
        <div>
          <p className="text-[9px] font-bold">Fuel your ride&apos;s math</p>
          <p className="mt-0.5 text-[6.5px] leading-snug text-white/90">
            Pick your units, enter distance and fuel — mileage is calculated automatically. Add fuel
            price for cost insights.
          </p>
        </div>
      </div>
      <ul className="mt-2.5 divide-y divide-[#e6e9ee] rounded-[10px] bg-white px-2.5">
        {fields.map(({ icon: Icon, label, unit }) => (
          <li key={label} className="flex items-center gap-2 py-2">
            <span className="text-secondary bg-secondary-tint grid size-5 place-items-center rounded-[5px]">
              <Icon className="size-3" />
            </span>
            <span className="flex-1">
              <span className="block text-[6px] tracking-wider text-[#8a919c] uppercase">
                {label}
              </span>
              <span className="text-ink block text-[9px]">0</span>
            </span>
            <span className="text-ink grid min-w-6 place-items-center rounded-full bg-[#eef1f5] px-1.5 py-1 text-[6.5px] font-bold">
              {unit}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex gap-2">
        <span className="flex h-8 flex-1 items-center justify-center gap-1 rounded-[8px] bg-[#1a7fe0] text-[9px] font-semibold text-white">
          <Zap className="size-3" /> Calculate
        </span>
        <span className="text-ink grid h-8 place-items-center rounded-[8px] bg-white px-3 text-[9px] font-semibold">
          Clear
        </span>
      </div>
      <p className="text-ink mt-3 flex items-center gap-1 text-[9px] font-bold">
        <History className="text-secondary size-3" /> Mileage History
      </p>
      <div className="mt-1.5 rounded-[10px] bg-white px-4 py-4 text-center text-[7px] leading-relaxed text-[#6b7380]">
        No saved entries yet. Calculate a mileage and hit Save — it&apos;ll land here with the bike
        name and date.
      </div>
    </div>
  );
}

export function MileageHistory() {
  const steps = [
    <>
      Choose a bike in{" "}
      <Link
        href="/digital-garage"
        className="hover:text-primary underline-offset-4 hover:underline"
      >
        Digital Garage
      </Link>
      .
    </>,
    <>Enter the distance and fuel used.</>,
    <>Tap Calculate, then Save.</>,
  ];
  return (
    <section aria-labelledby="history-title" className="overflow-hidden bg-white py-10">
      <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.85fr)]">
        <div>
          <FeatureEyebrow icon={History}>Mileage history</FeatureEyebrow>
          <h2
            id="history-title"
            className="text-ink mt-8 text-[44px] leading-[1.02] font-extrabold tracking-tight md:text-[56px]"
          >
            Track mileage
            <br />
            for each bike.
          </h2>
          <ol className="mt-8 space-y-6">
            {steps.map((s, i) => (
              <li key={i} className="flex items-center gap-6">
                <span className="font-display grid size-14 shrink-0 place-items-center rounded-[10px] bg-[#dbeafb] text-4xl font-bold text-[#1d3fe0]">
                  {i + 1}
                </span>
                <span className="font-display text-ink max-w-[240px] text-[28px] leading-[1.1] font-semibold">
                  {s}
                </span>
              </li>
            ))}
          </ol>
          <StoreBadges className="mt-8" />
        </div>
        <div className="relative">
          <div
            className="absolute inset-[-10%] -z-0 rounded-full bg-[radial-gradient(circle,rgba(75,152,191,0.22),transparent_65%)]"
            aria-hidden
          />
          <PhoneFrame className="relative mx-auto w-[290px] max-w-full rounded-[40px] p-[7px] ring-2 ring-[#c8ccd2]">
            <MileageAppScreen />
          </PhoneFrame>
        </div>
      </Container>
    </section>
  );
}
