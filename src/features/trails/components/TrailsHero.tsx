import {
  MapPin,
  MountainSnow,
  Play,
  Plus,
  Route,
  Star,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { ScriptNote } from "@/components/shared/ScriptNote";
import { SmartImage } from "@/components/shared/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import type { HomeStats } from "@/features/stats/schemas";
import { formatCompact } from "@/lib/format";
import { trailsImages } from "../trails-page";

export function TrailsHero({ stats }: { stats: HomeStats }) {
  const strip: { icon: LucideIcon; value: string; label: string }[] = [
    { icon: Route, value: `${formatCompact(stats.routes)}+`, label: "Trails Mapped" },
    { icon: MapPin, value: "28", label: "States & UTs" },
    { icon: MountainSnow, value: "50+", label: "Mountain Passes" },
    { icon: UsersRound, value: "100K+", label: "Trail Views" },
    { icon: Star, value: "4.8", label: "Community Rating" },
  ];

  return (
    <>
      <section aria-labelledby="trails-title" className="bg-deep relative isolate overflow-hidden">
        <SmartImage
          src={trailsImages.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,26,34,0.94)_0%,rgba(15,26,34,0.72)_40%,rgba(15,26,34,0.2)_75%,rgba(15,26,34,0.45)_100%)]" />

        <Container className="flex items-start justify-between gap-8 py-14 lg:py-16">
          <div>
            <p className="text-primary text-xs font-bold tracking-[0.18em] uppercase">Trails</p>
            <h1
              id="trails-title"
              className="font-display mt-4 text-5xl leading-[0.9] font-extrabold text-white uppercase md:text-7xl lg:text-[84px]"
            >
              Discover trails.
              <br />
              Ride with <span className="text-primary">confidence.</span>
            </h1>
            <p className="mt-6 max-w-[560px] text-base leading-relaxed text-white/85 md:text-lg">
              Explore curated motorcycle routes, scenic highways, mountain passes, coastal roads and
              city escapes across India. Real routes, real riders, real experiences.
            </p>
            {/* Adding a trail and the how-to video live in the app: app download popup */}
            <AppPromptZone className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/trails/new" size="lg">
                <Plus /> Add a Trail
              </ButtonLink>
              <ButtonLink href="/download" size="lg" variant="outline-light">
                <Play /> Watch How It Works
              </ButtonLink>
            </AppPromptZone>
          </div>
          <ScriptNote
            lines={["Great", "Routes", "Better", "Stories."]}
            className="mt-10 hidden -rotate-[14deg] text-[38px] text-white lg:block"
          />
        </Container>
      </section>

      <section aria-label="Trail stats" className="bg-deep border-t border-white/10">
        <Container>
          <ul className="grid grid-cols-2 gap-y-6 py-6 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-white/10">
            {strip.map(({ icon: Icon, value, label }) => (
              <li key={label} className="flex items-center gap-4 lg:justify-center lg:px-4">
                <Icon className="size-9 shrink-0 text-white" strokeWidth={1.25} aria-hidden />
                <p>
                  <span className="font-display block text-2xl leading-none font-bold text-white">
                    {value}
                  </span>
                  <span className="text-deep-text mt-1 block text-sm">{label}</span>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
