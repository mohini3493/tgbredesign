import { Container } from "@/components/layout/Container";
import { SmartImage } from "@/components/shared/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  contributeHref,
  contributionSteps,
  contributionWays,
  contributorsImages,
  nominateHref,
} from "../contributors-page";
import { ContributorsExplorer } from "./ContributorsExplorer";

const heading = "font-jakarta text-ink font-bold tracking-tight";
const eyebrow = "font-jakarta text-sm font-semibold uppercase";
const orangeButton =
  "bg-primary hover:bg-primary-hover font-jakarta h-9 rounded-[6px] px-5 text-base font-bold shadow-[0_4px_10px_rgba(255,119,35,0.3)]";

export function ContributorsHero() {
  return (
    <section
      aria-labelledby="contributors-title"
      className="relative isolate overflow-hidden bg-white"
    >
      <div className="absolute inset-y-0 right-0 -z-20 w-full md:w-[60%]">
        <SmartImage
          src={contributorsImages.hero}
          alt="Riders laughing together around a table of coffee cups on a hilltop"
          fill
          priority
          sizes="(min-width: 768px) 60vw, 100vw"
          className="object-cover object-[60%_center]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#fff_0%,#fff_38%,rgba(255,255,255,0.85)_44%,rgba(255,255,255,0)_58%)] max-md:bg-white/85" />
      <Container className="py-10 md:min-h-[286px] md:py-9">
        <p className={cn(eyebrow, "text-secondary")}>Community contributors</p>
        <h1 id="contributors-title" className={cn(heading, "mt-5 text-[34px] leading-[1.15]")}>
          Built by riders.
          <br />
          <span className="text-secondary">Powered by community.</span>
        </h1>
        <p className="text-ink mt-3 max-w-[290px] text-base leading-snug">
          Celebrating the people who give back and make motorcycling better.
        </p>
        <ButtonLink href={contributeHref} className={cn(orangeButton, "mt-6")}>
          Become a contributor
        </ButtonLink>
      </Container>
    </section>
  );
}

export function ContributorsMeet() {
  return (
    <section aria-labelledby="meet-title" className="pt-8 pb-5">
      <div className="text-center">
        <h2 id="meet-title" className={cn(heading, "text-[38px] leading-tight")}>
          Meet our contributors
        </h2>
        <p className="text-ink mt-0.5 text-base">The riders who give back to our community.</p>
      </div>
      <ContributorsExplorer />
    </section>
  );
}

export function ContributorsWays() {
  return (
    <section aria-labelledby="ways-title" className="border-t border-[#d5dae0] pt-6 pb-9">
      <p className={cn(eyebrow, "text-primary")}>Contribute to TGB</p>
      <h2 id="ways-title" className={cn(heading, "mt-3 text-[34px] leading-tight")}>
        Many ways to make a difference.
      </h2>
      <div className="mt-5 grid items-center gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,0.85fr)] md:gap-12">
        <div className="relative aspect-[491/226] overflow-hidden rounded-[10px] shadow-[0_8px_20px_rgba(17,20,24,0.14)]">
          <SmartImage
            src={contributorsImages.ways}
            alt="Four riders planning a route over a paper map at a roadside cafe"
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
        <ul className="divide-y divide-[#d5dae0]">
          {contributionWays.map((w) => (
            <li key={w.title} className="py-2.5 first:pt-0 last:pb-0">
              <h3 className={cn(heading, "text-lg")}>{w.title}</h3>
              <p className="text-ink text-[13px] leading-snug">{w.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function ContributorsMatters() {
  return (
    <section aria-labelledby="matters-title" className="bg-[#e7f3fb] py-8 text-center">
      <Container>
        <h2 id="matters-title" className={cn(heading, "text-[32px] leading-tight")}>
          Every contribution matters.
        </h2>
        <p className="text-ink mt-1 text-[15px]">
          From a useful suggestion to organising a local meetup, every effort helps us create a
          better experience for riders.
        </p>
        <ol className="mt-6 grid gap-6 sm:grid-cols-3 sm:gap-0">
          {contributionSteps.map((s, i) => (
            <li key={s} className="relative flex flex-col items-center">
              {i > 0 && (
                <span
                  aria-hidden
                  className="absolute top-4 left-0 hidden h-px w-12 -translate-x-1/2 bg-[#b6c3cf] sm:block"
                />
              )}
              <span
                className={cn(
                  "grid size-8 place-items-center rounded-full text-sm font-bold text-white",
                  i % 2 ? "bg-secondary" : "bg-primary",
                )}
              >
                {i + 1}
              </span>
              <span className="font-jakarta text-ink mt-2 text-[15px] font-semibold">{s}</span>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function ContributorsCta() {
  return (
    <section aria-labelledby="km-title" className="bg-white pt-9 pb-8 text-center">
      <Container>
        <h2 id="km-title" className={cn(heading, "text-[34px] leading-tight")}>
          Make your kilometres count.
        </h2>
        <p className="text-ink mt-0.5 text-base">Help shape The Good Biker together.</p>
        <div className="mt-4 flex flex-wrap justify-center gap-4">
          <ButtonLink href={contributeHref} className={orangeButton}>
            Become a contributor
          </ButtonLink>
          <ButtonLink
            href={nominateHref}
            className="font-jakarta text-ink hover:bg-ink h-9 rounded-[6px] border-2 border-[#1d2530] bg-white px-6 text-base font-bold shadow-none hover:text-white"
          >
            Nominate a rider
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
