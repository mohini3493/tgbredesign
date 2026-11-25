"use client";

import Link from "next/link";
import {
  ArrowRight,
  BedDouble,
  Building2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Compass,
  Fuel,
  Landmark,
  LayoutGrid,
  Lightbulb,
  Map as MapIcon,
  MapPin,
  Mountain,
  MountainSnow,
  Route,
  Search,
  SlidersHorizontal,
  Smartphone,
  Star,
  TrendingUp,
  Trees,
  Utensils,
  Waves,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { cn } from "@/lib/utils";
import {
  amenities,
  difficulties,
  featuredTrails,
  kmBetween,
  MAX_DISTANCE,
  NEARBY_ORIGIN,
  NEARBY_RADIUS_KM,
  rideTypes,
  trails,
  trailsImages,
  type Amenity,
  type RideType,
  type Trail,
  type TrailDifficulty,
} from "../trails-page";
import { FeaturedTrails, TrailCard, TrailsMap } from "./TrailCards";

const PER_PAGE = 9;

const typeIcons: Record<string, LucideIcon> = {
  all: Compass,
  mountains: Mountain,
  highways: Route,
  coastal: Waves,
  city: Building2,
  offbeat: Trees,
};
const amenityIcons: Record<Amenity, LucideIcon> = {
  fuel: Fuel,
  food: Utensils,
  stay: BedDouble,
  mechanic: Wrench,
  scenic: MountainSnow,
  poi: Landmark,
};

const tabs = [
  { id: "all", label: "All Trails", icon: Route },
  { id: "popular", label: "Popular", icon: TrendingUp },
  { id: "new", label: "Newly Added", icon: Clock3 },
  { id: "nearby", label: "Nearby You", icon: MapPin },
  { id: "editors", label: "Editor's Picks", icon: Star },
] as const;
type Tab = (typeof tabs)[number]["id"];

const sorts = {
  popular: { label: "Most Popular", fn: (a: Trail, b: Trail) => b.views - a.views },
  rating: {
    label: "Top Rated",
    fn: (a: Trail, b: Trail) => b.rating - a.rating || b.reviews - a.reviews,
  },
  newest: { label: "Newest", fn: (a: Trail, b: Trail) => a.addedDaysAgo - b.addedDaysAgo },
  shortest: { label: "Shortest", fn: (a: Trail, b: Trail) => a.distanceKm - b.distanceKm },
  longest: { label: "Longest", fn: (a: Trail, b: Trail) => b.distanceKm - a.distanceKm },
};
type Sort = keyof typeof sorts;

type Filters = {
  q: string;
  type: RideType | "all";
  levels: TrailDifficulty[];
  maxKm: number;
  state: string;
  start: string;
  end: string;
  amenities: Amenity[];
};
const initial: Filters = {
  q: "",
  type: "all",
  levels: [],
  maxKm: MAX_DISTANCE,
  state: "",
  start: "",
  end: "",
  amenities: [],
};

const states = [...new Set(trails.flatMap((t) => t.states))].sort();
const has = (text: string, q: string) => text.toLowerCase().includes(q.trim().toLowerCase());
const toggle = <T,>(list: T[], v: T) =>
  list.includes(v) ? list.filter((x) => x !== v) : [...list, v];

function matches(t: Trail, f: Filters, tab: Tab) {
  if (f.q && ![t.name, t.from, t.to, t.region, t.description].some((s) => has(s, f.q)))
    return false;
  if (f.type !== "all" && t.type !== f.type) return false;
  if (f.levels.length && !f.levels.includes(t.difficulty)) return false;
  if (f.maxKm < MAX_DISTANCE && t.distanceKm > f.maxKm) return false;
  if (f.state && !t.states.includes(f.state)) return false;
  if (f.start && !has(t.from, f.start)) return false;
  if (f.end && !has(t.to, f.end)) return false;
  if (f.amenities.some((a) => !t.amenities.includes(a))) return false;
  if (tab === "popular" && t.views < 10000) return false;
  if (tab === "new" && t.addedDaysAgo > 14) return false;
  if (tab === "nearby" && kmBetween(NEARBY_ORIGIN, t.start) > NEARBY_RADIUS_KM) return false;
  if (tab === "editors" && !t.editorsPick) return false;
  return true;
}

/** Filters, tabs, featured slider, trail grid / map and the right-hand sidebar. */
export function TrailsExplorer() {
  const [f, setF] = useState<Filters>(initial);
  const [tab, setTab] = useState<Tab>("all");
  const [sort, setSort] = useState<Sort>("popular");
  const [view, setView] = useState<"grid" | "map">("grid");
  const [page, setPage] = useState(1);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const set = (patch: Partial<Filters>) => {
    setF((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  const results = useMemo(
    () => trails.filter((t) => matches(t, f, tab)).sort(sorts[sort].fn),
    [f, tab, sort],
  );
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const current = Math.min(page, pages);
  const shown = results.slice((current - 1) * PER_PAGE, current * PER_PAGE);
  const featured = featuredTrails.flatMap(({ id, tagline }) => {
    const trail = trails.find((t) => t.id === id);
    return trail ? [{ trail, tagline }] : [];
  });

  const goTo = (n: number) => {
    setPage(n);
    document
      .getElementById("trails-results")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="grid gap-8 py-10 lg:grid-cols-[230px_minmax(0,1fr)] lg:py-12 xl:grid-cols-[240px_minmax(0,1fr)_290px]">
      {/* ---------- Filters ---------- */}
      <aside aria-label="Filter trails">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-ink text-2xl font-bold uppercase">Filter Trails</h2>
          <button
            type="button"
            onClick={() => {
              setF(initial);
              setTab("all");
              setPage(1);
            }}
            className="text-primary text-sm font-semibold hover:underline"
          >
            Reset All
          </button>
        </div>
        <button
          type="button"
          onClick={() => setFiltersOpen((o) => !o)}
          aria-expanded={filtersOpen}
          className="border-border text-ink mt-4 flex w-full items-center justify-center gap-2 rounded-[10px] border bg-white py-2.5 text-sm font-semibold lg:hidden"
        >
          <SlidersHorizontal className="size-4" aria-hidden />{" "}
          {filtersOpen ? "Hide filters" : "Show filters"}
        </button>

        <div className={cn("mt-5 space-y-7 lg:block", !filtersOpen && "hidden")}>
          <TextField
            icon={Search}
            label="Search trails"
            placeholder="Search trails, places or keywords..."
            value={f.q}
            onChange={(q) => set({ q })}
          />

          <FilterGroup title="Ride Type">
            <div className="grid grid-cols-2 gap-2">
              {rideTypes.map((r) => {
                const Icon = typeIcons[r.id];
                const on = f.type === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => set({ type: r.id })}
                    className={cn(
                      "flex items-center gap-2 rounded-[10px] border px-2.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors",
                      on
                        ? "border-primary bg-primary text-white"
                        : "border-border text-ink hover:border-primary bg-white",
                    )}
                  >
                    <Icon className="size-4 shrink-0" strokeWidth={1.6} aria-hidden /> {r.label}
                  </button>
                );
              })}
            </div>
          </FilterGroup>

          <FilterGroup title="Difficulty">
            <Check
              label="All"
              checked={f.levels.length === 0}
              onChange={() => set({ levels: [] })}
            />
            {difficulties.map((d) => (
              <Check
                key={d.id}
                label={d.label}
                checked={f.levels.includes(d.id)}
                onChange={() => set({ levels: toggle(f.levels, d.id) })}
              />
            ))}
          </FilterGroup>

          <FilterGroup title="Distance">
            <label className="sr-only" htmlFor="trail-distance">
              Maximum distance
            </label>
            <input
              id="trail-distance"
              type="range"
              min={50}
              max={MAX_DISTANCE}
              step={50}
              value={f.maxKm}
              onChange={(e) => set({ maxKm: Number(e.target.value) })}
              className="accent-primary w-full"
            />
            <div className="text-ink mt-1 flex justify-between text-xs">
              <span>0 km</span>
              <span className="font-semibold">
                {f.maxKm >= MAX_DISTANCE ? "1,000+ km" : `Up to ${f.maxKm} km`}
              </span>
            </div>
          </FilterGroup>

          <FilterGroup title="State / Region">
            <div className="relative">
              <label className="sr-only" htmlFor="trail-state">
                State or region
              </label>
              <select
                id="trail-state"
                value={f.state}
                onChange={(e) => set({ state: e.target.value })}
                className="border-border text-ink focus:border-primary h-11 w-full appearance-none rounded-[10px] border bg-white px-3 pr-9 text-sm outline-none"
              >
                <option value="">All India</option>
                {states.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <ChevronDown
                className="text-muted pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
                aria-hidden
              />
            </div>
          </FilterGroup>

          <FilterGroup title="Start Point">
            <TextField
              icon={Search}
              label="Start point"
              placeholder="Search start location"
              value={f.start}
              onChange={(start) => set({ start })}
            />
          </FilterGroup>
          <FilterGroup title="End Point">
            <TextField
              icon={Search}
              label="End point"
              placeholder="Search end location"
              value={f.end}
              onChange={(end) => set({ end })}
            />
          </FilterGroup>

          <FilterGroup title="Amenities">
            {amenities.map((a) => {
              const Icon = amenityIcons[a.id];
              return (
                <Check
                  key={a.id}
                  label={
                    <span className="flex items-center gap-2.5">
                      <Icon className="text-ink size-4" strokeWidth={1.6} aria-hidden /> {a.label}
                    </span>
                  }
                  checked={f.amenities.includes(a.id)}
                  onChange={() => set({ amenities: toggle(f.amenities, a.id) })}
                />
              );
            })}
          </FilterGroup>
        </div>
      </aside>

      {/* ---------- Results ---------- */}
      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Trail lists"
            className="no-scrollbar -mx-1 flex gap-1 overflow-x-auto px-1"
          >
            {tabs.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => {
                  setTab(id);
                  setPage(1);
                }}
                className={cn(
                  "flex shrink-0 items-center gap-1.5 border-b-2 px-2.5 py-2.5 text-sm font-semibold transition-colors",
                  tab === id
                    ? "border-primary text-ink"
                    : "text-muted hover:text-ink border-transparent",
                )}
              >
                <Icon className={cn("size-4", tab === id && "text-primary")} aria-hidden /> {label}
              </button>
            ))}
          </div>
          <div
            className="border-border flex rounded-[10px] border bg-white p-1"
            role="group"
            aria-label="View"
          >
            {(
              [
                ["grid", "Grid", LayoutGrid],
                ["map", "Map", MapIcon],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                aria-pressed={view === id}
                onClick={() => setView(id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 text-sm font-semibold transition-colors",
                  view === id ? "bg-primary text-white" : "text-muted hover:text-ink",
                )}
              >
                <Icon className="size-4" aria-hidden /> {label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <FeaturedTrails items={featured} />
        </div>

        <div
          id="trails-results"
          className="mt-8 flex scroll-mt-24 flex-wrap items-center justify-between gap-3"
        >
          <h2 className="font-display text-ink text-2xl font-bold uppercase">
            Trails ({results.length})
          </h2>
          <label className="border-border text-muted relative flex items-center gap-1 rounded-[10px] border bg-white py-2 pr-8 pl-3 text-xs">
            Sort by:
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="text-ink appearance-none bg-transparent font-semibold outline-none"
            >
              {Object.entries(sorts).map(([id, s]) => (
                <option key={id} value={id}>
                  {s.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="text-ink pointer-events-none absolute right-2.5 size-4"
              aria-hidden
            />
          </label>
        </div>

        {results.length === 0 ? (
          <div className="rounded-card border-border mt-5 border border-dashed bg-white px-6 py-14 text-center">
            <p className="text-ink font-semibold">No trails match these filters.</p>
            <button
              type="button"
              onClick={() => {
                setF(initial);
                setTab("all");
              }}
              className="text-primary mt-2 text-sm font-semibold hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : view === "grid" ? (
          <AppPromptZone>
            <ul className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3" aria-live="polite">
              {shown.map((t) => (
                <TrailCard key={t.id} trail={t} />
              ))}
            </ul>
          </AppPromptZone>
        ) : (
          <div className="rounded-card border-border mt-5 grid gap-6 border bg-[#f4f6ef] p-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:p-6">
            <TrailsMap trails={results} labels className="mx-auto w-full max-w-[560px]" />
            <AppPromptZone>
              <ol className="divide-border max-h-[520px] divide-y overflow-y-auto rounded-[12px] bg-white px-4">
                {results.map((t) => (
                  <li key={t.id} className="relative py-3">
                    <Link
                      href={`/trails/${t.id}`}
                      className="text-ink hover:text-primary font-semibold after:absolute after:inset-0"
                    >
                      {t.name}
                    </Link>
                    <p className="text-muted text-xs">
                      {t.distanceKm} km · {t.region}
                    </p>
                  </li>
                ))}
              </ol>
            </AppPromptZone>
          </div>
        )}

        {view === "grid" && pages > 1 && (
          <nav aria-label="Trail pages" className="mt-8 flex items-center justify-center gap-1.5">
            <PageButton
              label="Previous page"
              disabled={current === 1}
              onClick={() => goTo(current - 1)}
            >
              <ChevronLeft className="size-4" aria-hidden />
            </PageButton>
            {Array.from({ length: pages }, (_, n) => n + 1).map((n) => (
              <PageButton
                key={n}
                label={`Page ${n}`}
                current={n === current}
                onClick={() => goTo(n)}
              >
                {n}
              </PageButton>
            ))}
            <PageButton
              label="Next page"
              disabled={current === pages}
              onClick={() => goTo(current + 1)}
            >
              <ChevronRight className="size-4" aria-hidden />
            </PageButton>
          </nav>
        )}
      </div>

      {/* ---------- Sidebar ---------- */}
      <aside
        aria-label="More from trails"
        className="grid content-start gap-5 sm:grid-cols-2 lg:col-span-2 xl:col-span-1 xl:grid-cols-1"
      >
        <div className="rounded-card border-border relative overflow-hidden border bg-[#f4f6ef] p-3">
          <TrailsMap trails={shown.length ? shown : trails} className="w-full" />
          <button
            type="button"
            onClick={() => {
              setView("map");
              document.getElementById("trails-results")?.scrollIntoView({ behavior: "smooth" });
            }}
            className="shadow-card text-ink hover:text-primary absolute right-4 bottom-4 flex items-center gap-1.5 rounded-[10px] bg-white px-3.5 py-2 text-xs font-semibold"
          >
            View on Full Map <ArrowRight className="size-3.5" aria-hidden />
          </button>
        </div>

        <div className="rounded-card border-border border bg-white p-6">
          <h2 className="text-ink flex items-center gap-3 font-semibold">
            <MountainSnow className="text-primary size-7 shrink-0" strokeWidth={1.5} aria-hidden />{" "}
            Create &amp; Share Your Own Trail
          </h2>
          <p className="text-muted mt-2 text-sm">
            Help the community discover new routes. Add waypoints, photos, tips and more.
          </p>
          <AppPromptZone className="mt-5 inline-flex">
            <ButtonLink href="/trails/new">
              Add a Trail <ArrowRight />
            </ButtonLink>
          </AppPromptZone>
        </div>

        <div className="bg-deep rounded-card relative overflow-hidden p-6">
          <h2 className="flex items-center gap-2.5 font-semibold text-white">
            <Smartphone className="text-primary size-6" strokeWidth={1.5} aria-hidden /> Take Trails
            With You
          </h2>
          <p className="text-deep-text mt-3 max-w-[200px] text-sm">
            Plan your next ride, navigate routes, save offline and track your journey on the TGB
            App.
          </p>
          <StoreBadges className="mt-5 [&>a]:h-11 [&>a]:w-[150px] [&>a_span>span:last-child]:text-[17px] [&>a_svg]:size-6" />
          <div
            className="pointer-events-none absolute -right-10 bottom-0 hidden h-[170px] w-[150px] opacity-90 xl:block"
            aria-hidden
          >
            <SmartImage
              src="/images/app/app-screens.png"
              alt=""
              fill
              sizes="150px"
              className="object-contain object-bottom"
            />
          </div>
        </div>

        <div className="rounded-card relative isolate overflow-hidden p-6">
          <SmartImage
            src={trailsImages.tips}
            alt=""
            fill
            sizes="300px"
            className="-z-20 object-cover"
          />
          <div className="bg-deep/70 absolute inset-0 -z-10" />
          <Lightbulb className="text-primary size-8" strokeWidth={1.5} aria-hidden />
          <h2 className="font-display mt-3 text-3xl font-bold text-white uppercase">Rider Tips</h2>
          <p className="mt-1 text-sm text-white/85">
            Essential tips for safer, better and more enjoyable rides.
          </p>
          {/* Blog isn't built yet: app download popup */}
          <AppPromptZone className="mt-5 inline-flex">
            <ButtonLink
              href="/blog"
              variant="outline-light"
              size="sm"
              className="text-ink border-white bg-white"
            >
              View Ride Tips <ArrowRight />
            </ButtonLink>
          </AppPromptZone>
        </div>
      </aside>
    </div>
  );
}

/* ---------- Small pieces ---------- */

function FilterGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset>
      <legend className="text-ink mb-3 text-xs font-bold tracking-[0.06em] uppercase">
        {title}
      </legend>
      <div className="space-y-2.5">{children}</div>
    </fieldset>
  );
}

function Check({
  label,
  checked,
  onChange,
}: {
  label: ReactNode;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label className="text-ink flex cursor-pointer items-center gap-2.5 text-sm">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="accent-primary size-4 shrink-0"
      />
      {label}
    </label>
  );
}

function TextField({
  icon: Icon,
  label,
  placeholder,
  value,
  onChange,
}: {
  icon: LucideIcon;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="relative block">
      <span className="sr-only">{label}</span>
      <Icon
        className="text-muted pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
        aria-hidden
      />
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-border text-ink placeholder:text-muted focus:border-primary h-11 w-full rounded-[10px] border bg-white pr-3 pl-9 text-sm outline-none"
      />
    </label>
  );
}

function PageButton({
  children,
  label,
  current,
  disabled,
  onClick,
}: {
  children: ReactNode;
  label: string;
  current?: boolean;
  disabled?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-current={current ? "page" : undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "grid size-9 place-items-center rounded-[8px] text-sm font-semibold transition-colors disabled:opacity-40",
        current ? "bg-primary text-white" : "text-ink hover:bg-page",
      )}
    >
      {children}
    </button>
  );
}
