"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Eye,
  Gauge,
  Heart,
  MapPin,
  Route,
  Star,
} from "lucide-react";
import { useState } from "react";
import { SmartImage } from "@/components/shared/SmartImage";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { useAppPrompt } from "@/features/home/store/appPrompt";
import { INDIA } from "@/features/riders/components/profile/IndiaRideMap";
import { formatCompact } from "@/lib/format";
import { cn } from "@/lib/utils";
import { difficulties, project, type Trail } from "../trails-page";

const difficultyLabel = Object.fromEntries(difficulties.map((d) => [d.id, d.label]));

function tagTone(tag: string) {
  if (tag === "Popular") return "bg-secondary-tint text-secondary";
  if (tag === "New" || tag === "Coastal") return "bg-secondary text-white";
  return "bg-white text-ink";
}

/* ---------- Grid card ---------- */

export function TrailCard({ trail }: { trail: Trail }) {
  const show = useAppPrompt((s) => s.show);
  return (
    <li className="rounded-card border-border shadow-card hover:shadow-card-hover group relative flex flex-col overflow-hidden border bg-white transition duration-300 hover:-translate-y-0.5">
      <div className="relative h-40">
        <SmartImage
          src={trail.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 20vw, (min-width: 640px) 45vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span
          className={cn(
            "absolute top-3 left-3 rounded-md px-2.5 py-1 text-[10px] font-bold uppercase",
            tagTone(trail.tag),
          )}
        >
          {trail.tag}
        </span>
        {/* Saving needs an account: app download popup */}
        <button
          type="button"
          onClick={show}
          aria-label={`Like ${trail.name}`}
          className="hover:text-primary absolute top-2.5 right-2.5 z-10 grid size-8 place-items-center rounded-full text-white transition-colors"
        >
          <Heart className="size-5 drop-shadow" aria-hidden />
        </button>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-jakarta text-ink font-semibold">
          <Link href={`/trails/${trail.id}`} className="after:absolute after:inset-0">
            {trail.name}
          </Link>
        </h3>
        <p className="text-muted mt-1.5 flex items-center gap-1.5 text-xs">
          <Route className="size-3.5 shrink-0" aria-hidden /> {trail.distanceKm} km
          <span className="text-ink ml-2 font-semibold">{difficultyLabel[trail.difficulty]}</span>
        </p>
        <p className="text-muted mt-1 flex items-center gap-1.5 text-xs">
          <MapPin className="size-3.5 shrink-0" aria-hidden /> {trail.region}
        </p>
        <p className="mt-2.5 mb-3 line-clamp-2 text-sm leading-snug">{trail.description}</p>
        <div className="border-border [p+border-border text-xs]:mt-3 mt-auto flex items-center gap-4 border-t pt-3 text-xs">
          <span className="text-muted flex items-center gap-1">
            <Eye className="size-3.5" aria-hidden />
            <span className="sr-only">Views:</span> {formatCompact(trail.views)}
          </span>
          <span className="text-muted flex items-center gap-1">
            <Star className="text-primary size-3.5" aria-hidden />
            <span className="sr-only">Rating:</span> {trail.rating} ({trail.reviews})
          </span>
          <button
            type="button"
            onClick={show}
            aria-label={`Save ${trail.name}`}
            className="text-ink hover:text-primary relative z-10 ml-auto transition-colors"
          >
            <Bookmark className="size-4" aria-hidden />
          </button>
        </div>
      </div>
    </li>
  );
}

/* ---------- Featured slider ---------- */

export function FeaturedTrails({ items }: { items: { trail: Trail; tagline: string }[] }) {
  const [i, setI] = useState(0);
  if (items.length === 0) return null;
  const { trail, tagline } = items[i];
  const go = (d: number) => setI((n) => (n + d + items.length) % items.length);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured trails"
      className="bg-deep rounded-card relative isolate min-h-[230px] overflow-hidden"
    >
      {items.map(({ trail: t }, n) => (
        <SmartImage
          key={t.id}
          src={t.image}
          alt=""
          fill
          sizes="(min-width: 1280px) 50vw, 100vw"
          className={cn(
            "-z-20 object-cover transition-opacity duration-700",
            n === i ? "opacity-100" : "opacity-0",
          )}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(15,26,34,0.92)_0%,rgba(15,26,34,0.6)_45%,rgba(15,26,34,0.05)_100%)]" />

      <div className="px-12 py-6 md:px-14" aria-live="polite">
        <span className="bg-primary rounded-md px-2.5 py-1 text-[10px] font-bold text-white uppercase">
          Featured trail
        </span>
        <h2 className="font-jakarta mt-3 text-3xl font-bold text-white md:text-4xl">
          {trail.name}
        </h2>
        <p className="mt-2 text-sm text-white/85">{tagline}</p>
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white">
          <span className="flex items-center gap-1.5">
            <Route className="text-primary size-3.5" aria-hidden /> {trail.distanceKm} km
          </span>
          <span className="flex items-center gap-1.5">
            <Gauge className="text-primary size-3.5" aria-hidden />{" "}
            {difficultyLabel[trail.difficulty]}
          </span>
          <span className="flex items-center gap-1.5">
            <MapPin className="text-primary size-3.5" aria-hidden /> {trail.region}
          </span>
        </p>
        <AppPromptZone className="mt-5 inline-flex">
          <ButtonLink href={`/trails/${trail.id}`}>
            View Trail <ArrowRight />
          </ButtonLink>
        </AppPromptZone>
      </div>

      <button
        type="button"
        onClick={() => go(-1)}
        aria-label="Previous featured trail"
        className="text-ink hover:bg-primary absolute top-1/2 left-2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-white/85 transition-colors hover:text-white"
      >
        <ChevronLeft className="size-4" aria-hidden />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        aria-label="Next featured trail"
        className="text-ink hover:bg-primary absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-white transition-colors hover:text-white"
      >
        <ChevronRight className="size-4" aria-hidden />
      </button>
      <div className="absolute right-0 bottom-3 left-0 flex justify-center gap-1.5">
        {items.map(({ trail: t }, n) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setI(n)}
            aria-label={`Show ${t.name}`}
            aria-current={n === i}
            className={cn(
              "h-1.5 rounded-full transition-all",
              n === i ? "bg-primary w-4" : "w-1.5 bg-white/60",
            )}
          />
        ))}
      </div>
    </section>
  );
}

/* ---------- Map ---------- */

/** India outline with each trail drawn start → end. */
export function TrailsMap({
  trails,
  labels = false,
  className,
}: {
  trails: Trail[];
  labels?: boolean;
  className?: string;
}) {
  return (
    <svg
      viewBox="-6 -4 308 304"
      className={className}
      role="img"
      aria-label={`Map of India showing ${trails.length} trails`}
    >
      <path d={INDIA} fill="#e8eedb" stroke="#b9c4a2" strokeWidth="1" strokeLinejoin="round" />
      {trails.map((t) => {
        const [x1, y1] = project(t.start);
        const [x2, y2] = project(t.end);
        return (
          <g key={t.id}>
            <line
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#ff7723"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx={x1} cy={y1} r="2.6" fill="#fff" stroke="#ff7723" strokeWidth="1.4" />
            <circle cx={x2} cy={y2} r="3" fill="#ff7723" stroke="#fff" strokeWidth="1" />
            {labels && (
              <text x={x2 + 5} y={y2 + 2} fontSize="6.5" fontWeight="600" fill="#1a2730">
                {t.name}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
