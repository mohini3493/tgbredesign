import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { SmartImage } from "@/components/shared/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  applyHref,
  careersImages,
  careersValues,
  impactAreas,
  journeySteps,
} from "../careers-page";
import { OpenPositions } from "./OpenPositions";

const heading = "font-jakarta text-ink font-bold tracking-tight";
const orangeButton =
  "bg-primary hover:bg-primary-hover font-jakarta h-[38px] rounded-[6px] px-5 text-base font-bold shadow-[0_4px_10px_rgba(255,119,35,0.3)]";

export function CareersHero() {
  return (
    <section aria-labelledby="careers-title" className="bg-white pt-6 pb-8">
      <Container className="grid items-center gap-8 md:grid-cols-[minmax(0,0.7fr)_minmax(0,1fr)]">
        <div className="self-start">
          <nav aria-label="Breadcrumb">
            <ol className="text-ink flex items-center gap-1.5 text-xs">
              <li>
                <Link href="/" className="hover:text-primary">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">Careers</li>
            </ol>
          </nav>
          <p className="font-jakarta text-secondary mt-5 text-sm font-semibold uppercase">
            Careers at The Good Biker<sup>®</sup>
          </p>
          <h1
            id="careers-title"
            className={cn(heading, "mt-3 text-[34px] leading-[1.1] md:text-[36px]")}
          >
            Your next adventure
            <br />
            <span className="text-secondary text-[40px]">starts here.</span>
          </h1>
          <p className="text-ink mt-4 max-w-[290px] text-[15px] leading-snug">
            Help us shape the future of motorcycling, community and technology.
          </p>
          <ButtonLink href="#open-positions" className={cn(orangeButton, "mt-6")}>
            Explore open roles
          </ButtonLink>
        </div>
        <div className="relative aspect-[480/272] overflow-hidden rounded-[12px] shadow-[0_8px_24px_rgba(17,20,24,0.12)]">
          <SmartImage
            src={careersImages.hero}
            alt="Three teammates smiling at a laptop in a bright office with a motorcycle behind them"
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover"
          />
        </div>
      </Container>
    </section>
  );
}

export function CareersValues() {
  return (
    <section aria-labelledby="values-title" className="pt-4 pb-10 text-center md:text-left">
      <h2 id="values-title" className={cn(heading, "text-center text-[34px] leading-tight")}>
        Work on what you love.
      </h2>
      <p className="text-ink mt-1 text-center text-[15px]">
        Build products for riders, bring communities together and create meaningful experiences.
      </p>
      <ul className="mt-10 grid gap-8 px-0 sm:grid-cols-3 md:px-7">
        {careersValues.map((v) => (
          <li key={v.title}>
            <span
              aria-hidden
              className={cn(
                "mx-auto block h-[3px] w-10 rounded-full md:mx-0",
                v.accent === "blue" ? "bg-secondary" : "bg-primary",
              )}
            />
            <h3 className={cn(heading, "mt-4 text-xl")}>{v.title}</h3>
            <p className="text-ink mx-auto mt-1 max-w-[200px] text-sm leading-snug md:mx-0">
              {v.text}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function CareersImpact() {
  return (
    <section aria-labelledby="impact-title" className="border-t border-[#d5dae0] pt-8 pb-8">
      <h2 id="impact-title" className={cn(heading, "text-[30px] leading-tight")}>
        Where you can make an impact.
      </h2>
      <div className="mt-5 grid items-start gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <div className="relative aspect-[523/240] overflow-hidden rounded-[10px] shadow-[0_8px_20px_rgba(17,20,24,0.12)]">
          <SmartImage
            src={careersImages.impact}
            alt="Riders in jackets laughing together at a TGB community meetup"
            fill
            sizes="(min-width: 768px) 60vw, 100vw"
            className="object-cover"
          />
        </div>
        <ul className="divide-y divide-[#d5dae0]">
          {impactAreas.map((a) => (
            <li key={a.title} className="py-4 first:pt-0">
              <h3 className={cn(heading, "text-lg")}>{a.title}</h3>
              <p className="text-ink mt-0.5 text-sm leading-snug">{a.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CareersOpenings() {
  return (
    <div className="border-t border-[#d5dae0] pb-14">
      <OpenPositions />
    </div>
  );
}

export function CareersJourney() {
  return (
    <section aria-labelledby="journey-title" className="bg-[#e7f3fb] py-9">
      <Container>
        <h2 id="journey-title" className={cn(heading, "text-[30px] leading-tight")}>
          Your journey with us.
        </h2>
        <p className="text-ink mt-1 text-base">A simple proposed application process.</p>
        <ol className="mt-5 grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {journeySteps.map((s, i) => (
            <li key={s.title}>
              <span
                className={cn(
                  "mx-auto grid size-[30px] place-items-center rounded-full text-sm font-bold text-white",
                  i % 2 ? "bg-secondary" : "bg-primary",
                )}
              >
                {i + 1}
              </span>
              <h3 className={cn(heading, "mt-2 text-lg")}>{s.title}</h3>
              <p className="text-ink mx-auto mt-0.5 max-w-[170px] text-sm leading-snug">{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function CareersCta() {
  return (
    <section aria-labelledby="cta-title" className="mt-4 bg-[#e7f3fb] py-8">
      <Container className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 id="cta-title" className={cn(heading, "text-[30px] leading-tight")}>
            Don&apos;t see the right role?
          </h2>
          <p className="text-ink mt-1 text-base">Tell us how you would like to contribute.</p>
        </div>
        <ButtonLink href={applyHref()} className={cn(orangeButton, "self-start px-7 md:self-auto")}>
          Share your profile
        </ButtonLink>
      </Container>
    </section>
  );
}
