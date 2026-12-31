"use client";

import { Route, Share2, Timer } from "lucide-react";
import { useState } from "react";
import { SmartImage } from "@/components/shared/SmartImage";
import { useAppPrompt } from "@/features/home/store/appPrompt";
import { cn } from "@/lib/utils";
import type { PastRide, RideKind } from "../ride-tracker-page";

const tabs: { id: RideKind | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "solo", label: "Solo" },
  { id: "group", label: "Group" },
];

/** "My Rides" list with All / Solo / Group tabs. Sharing needs the app: app download popup. */
export function MyRidesCard({ rides }: { rides: PastRide[] }) {
  const [tab, setTab] = useState<RideKind | "all">("all");
  const show = useAppPrompt((s) => s.show);
  const visible = rides.filter((r) => tab === "all" || r.kind === tab);

  return (
    <div className="border-border rounded-[12px] border bg-white p-4">
      <div role="group" aria-label="Filter rides" className="grid grid-cols-3 gap-1.5">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cn(
              "font-display h-9 rounded-[6px] text-xl font-semibold transition-colors",
              tab === t.id ? "bg-[#0d4fd6] text-white" : "text-ink bg-[#e6ebf1] hover:bg-[#d8e0ea]",
            )}
          >
            {t.label}
          </button>
        ))}
      </div>
      <ul className="divide-border mt-3 divide-y" aria-live="polite">
        {visible.map((r) => (
          <li key={r.id} className="flex items-center gap-3 py-2.5 sm:gap-4">
            <div className="relative aspect-[187/73] w-[32%] max-w-[190px] shrink-0 overflow-hidden rounded-[6px] sm:w-[40%]">
              <SmartImage src={r.image} alt="" fill sizes="190px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-display text-ink text-xl leading-tight font-bold sm:text-2xl">
                {r.name}
              </h3>
              <p className="text-ink mt-1 flex flex-wrap items-center gap-x-3 text-base sm:text-lg">
                <span className="flex items-center gap-1.5">
                  <Route className="size-5" aria-hidden /> {r.distanceKm} km
                </span>
                <span className="h-4 w-px bg-[#cfd6de]" aria-hidden />
                <span className="flex items-center gap-1.5">
                  <Timer className="size-5" aria-hidden /> {r.time}
                </span>
              </p>
            </div>
            <button
              type="button"
              onClick={show}
              aria-label={`Share ${r.name}`}
              className="border-border text-ink hover:border-primary hover:text-primary grid size-10 shrink-0 place-items-center rounded-[8px] border transition-colors"
            >
              <Share2 className="size-5" aria-hidden />
            </button>
          </li>
        ))}
        {visible.length === 0 && <li className="py-6 text-center text-sm">No rides here yet.</li>}
      </ul>
    </div>
  );
}
