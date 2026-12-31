import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { cn } from "@/lib/utils";
import { aboutUsImages, aboutUsPillars } from "../about-us-page";

const headline = "text-ink font-extrabold tracking-tight";
const orangeButton =
  "bg-primary hover:bg-primary-hover font-display h-11 rounded-[8px] px-5 text-xl font-bold";

/** Underlined text link with the orange arrow, used across the page. */
function ArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group text-ink decoration-primary hover:text-primary inline-flex items-center gap-1.5 font-bold underline decoration-2 underline-offset-4 transition-colors",
        className,
      )}
    >
      {children}
      <ArrowRight
        className="text-primary size-[1.1em] transition-transform group-hover:translate-x-0.5"
        aria-hidden
      />
    </Link>
  );
}

/* ---------- Hero ---------- */

export function AboutUsHero() {
  return (
    <section aria-labelledby="about-us-title" className="relative isolate overflow-hidden bg-white">
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[66%]">
        <SmartImage
          src={aboutUsImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 66vw, 100vw"
          className="object-cover object-[60%_40%]"
        />
        {/* Fade the photo into the white panel behind the copy */}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0.85)_12%,rgba(255,255,255,0)_32%)] max-md:bg-white/85" />
      </div>

      <Container className="py-4 md:min-h-[470px] md:pb-14">
        <nav aria-label="Breadcrumb">
          <ol className="text-ink flex items-center gap-1.5 text-sm">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li aria-current="page">About Us</li>
          </ol>
        </nav>
        <p className="font-display text-primary mt-7 text-2xl leading-none font-bold uppercase">
          About The Good Biker<sup className="text-sm">®</sup>
        </p>
        <h1 className={cn(headline, "mt-3 text-[40px] leading-[1.02] md:text-[50px]")}>
          More than a ride.
          <br />
          <span className="text-secondary italic">
            A community on
            <br />
            two wheels.
          </span>
        </h1>
        <span className="bg-primary mt-5 block h-1 w-10 rounded-full" aria-hidden />
        <p className="text-ink mt-4 max-w-[370px] text-lg leading-snug">
          Connecting the people, places and experiences that make motorcycling special.
        </p>
        <ButtonLink href="/clubs" className={cn(orangeButton, "mt-5")}>
          Explore the Community
        </ButtonLink>
      </Container>
    </section>
  );
}

/* ---------- Story + mission / vision ---------- */

export function AboutUsStory() {
  return (
    <section aria-labelledby="story-title" className="bg-white pt-8 pb-4">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.85fr)] lg:gap-12">
          <div className="relative aspect-[505/261] overflow-hidden rounded-[12px]">
            <SmartImage
              src={aboutUsImages.story}
              alt="Two riders packing their luggage for a ride"
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-display text-secondary text-2xl font-bold uppercase">Our story</p>
            <h2
              id="story-title"
              className={cn(headline, "mt-1 text-[34px] leading-[1.05] md:text-[40px]")}
            >
              It started with the
              <br />
              love of riding.
            </h2>
            <p className="text-ink mt-4 text-lg leading-snug">
              Every rider has a story. Every road has a discovery. The Good Biker was created to
              bring these experiences together.
            </p>
            <p className="text-ink mt-4 text-lg leading-snug">
              We&apos;re building a connected home for motorcycle riders to find their people,
              explore new roads, share knowledge and ride responsibly.
            </p>
          </div>
        </div>

        <dl className="mt-6 grid border-y border-[#cfe3ee] py-4 md:grid-cols-2 md:divide-x md:divide-[#cfe3ee]">
          {[
            ["Our mission", "Make motorcycling more connected, accessible and responsible."],
            [
              "Our vision",
              "Build a thriving motorcycling community that brings riders together across India and beyond.",
            ],
          ].map(([title, text]) => (
            <div key={title} className="flex flex-col-reverse py-2 md:px-[8%]">
              <dd className="text-ink mt-1 max-w-[360px] text-lg leading-snug">{text}</dd>
              <dt className="text-secondary text-[26px] leading-tight font-bold tracking-tight">
                {title}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

/* ---------- One passion: four pillars ---------- */

export function AboutUsPillars() {
  return (
    <section aria-labelledby="passion-title" className="bg-white pt-4 pb-6">
      <Container>
        <div className="text-center">
          <h2
            id="passion-title"
            className={cn(headline, "text-[30px] leading-tight md:text-[38px]")}
          >
            One passion. A world of possibilities.
          </h2>
          <p className="text-ink mt-2 text-lg">
            The Good Biker connects the many sides of motorcycling.
          </p>
        </div>
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
          {aboutUsPillars.map((p) => (
            <li key={p.title} className="flex flex-col">
              <div className="relative aspect-[222/144] overflow-hidden rounded-[10px]">
                <SmartImage
                  src={p.image}
                  alt={p.alt}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col px-2 pt-2.5">
                <h3 className="font-display text-ink text-2xl leading-tight font-bold">
                  {p.title}
                </h3>
                <p className="text-ink mt-0.5 mb-3 max-w-[230px] text-[15px] leading-snug">
                  {p.text}
                </p>
                <AppPromptZone className="mt-auto">
                  <ArrowLink href={p.href} className="text-[15px]">
                    {p.cta}
                  </ArrowLink>
                </AppPromptZone>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Built with the community ---------- */

export function AboutUsCommunity() {
  return (
    <section aria-labelledby="community-title" className="bg-[#e8f3fa] py-5">
      <Container className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-12">
        <div className="relative aspect-[466/134] overflow-hidden rounded-[10px]">
          <SmartImage
            src={aboutUsImages.community}
            alt="Riders of all ages laughing together at a meetup"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div>
          <h2
            id="community-title"
            className="font-display text-ink text-4xl leading-none font-extrabold md:text-[42px]"
          >
            Built with the community.
          </h2>
          <p className="text-ink mt-2 max-w-[420px] text-lg leading-snug">
            From city leaders and club admins to creators and everyday riders, the people who
            contribute help TGB grow.
          </p>
          <ArrowLink href="/contributors" className="mt-2 text-lg">
            Meet our community contributors
          </ArrowLink>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Do the Ride Thing ---------- */

export function AboutUsRideBand() {
  return (
    <section
      aria-labelledby="ride-band-title"
      className="relative isolate overflow-hidden bg-[#3f86b8]"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:right-[14%] md:w-[56%] md:[mask-image:linear-gradient(90deg,transparent,#000_30%,#000_80%,transparent)]">
        <SmartImage
          src={aboutUsImages.rideBand}
          alt=""
          fill
          sizes="(min-width: 768px) 56vw, 100vw"
          className="object-cover object-[50%_55%]"
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(47,112,160,0.95)_0%,rgba(47,112,160,0.7)_35%,rgba(47,112,160,0)_55%)] max-md:bg-[#2f70a0]/80" />

      <Container className="flex flex-col gap-6 py-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2
            id="ride-band-title"
            className="font-display text-5xl leading-none font-extrabold tracking-tight text-white italic md:text-[52px]"
          >
            Do the Ride Thing<sup className="text-xl">®</sup>
          </h2>
          <p className="mt-1 text-xl font-semibold text-white">
            Ride responsibly. Respect the road. Grow together.
          </p>
          <AppPromptZone className="mt-3 inline-flex">
            <ButtonLink
              href="/download"
              className={cn(orangeButton, "h-10 border-2 border-white px-8")}
            >
              Join the Community
            </ButtonLink>
          </AppPromptZone>
        </div>
        <StoreBadges className="md:flex-col" />
      </Container>
    </section>
  );
}
