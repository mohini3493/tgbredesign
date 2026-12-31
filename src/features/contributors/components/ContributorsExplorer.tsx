"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { SmartImage } from "@/components/shared/SmartImage";
import { contributors } from "../contributors-page";

const cities = [...new Set(contributors.map((c) => c.city))];
const roles = [...new Set(contributors.map((c) => c.role))];
const control =
  "focus-within:border-secondary flex h-8 items-center rounded-[6px] border border-[#9aa3ad] bg-white shadow-[0_1px_3px_rgba(17,20,24,0.08)]";

function Select({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
}) {
  return (
    <label className={`${control} relative`}>
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="text-ink h-full w-full appearance-none bg-transparent pr-9 pl-3 text-sm outline-none"
      >
        <option value="">{label}</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
      <ChevronDown className="text-ink pointer-events-none absolute right-3 size-4" aria-hidden />
    </label>
  );
}

/** "Meet our contributors": name search + city/role filters over the contributor cards. */
export function ContributorsExplorer() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [role, setRole] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return contributors.filter(
      (c) =>
        (!city || c.city === city) &&
        (!role || c.role === role) &&
        (!q || c.name.toLowerCase().includes(q)),
    );
  }, [query, city, role]);

  return (
    <>
      <div className="mx-auto mt-6 grid max-w-[795px] gap-4 sm:grid-cols-[1.45fr_1fr_1fr]">
        <label className={`${control} gap-2.5 px-3.5`}>
          <Search className="text-ink size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search by name</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name"
            className="text-ink w-full bg-transparent text-sm outline-none placeholder:text-[#3d4651]"
          />
        </label>
        <Select label="City" value={city} options={cities} onChange={setCity} />
        <Select label="Role" value={role} options={roles} onChange={setRole} />
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4">
        {list.map((c) => (
          <li key={c.name}>
            <div className="relative aspect-[202/177] overflow-hidden rounded-[10px] shadow-[0_4px_12px_rgba(17,20,24,0.12)]">
              <SmartImage
                src={c.image}
                alt={`${c.name}, ${c.role.toLowerCase()} from ${c.city}`}
                fill
                sizes="(min-width: 1024px) 22vw, 48vw"
                className="object-cover"
              />
            </div>
            <div className="px-3 pt-2">
              <h3 className="font-jakarta text-ink text-xl leading-tight font-bold">{c.name}</h3>
              <p className="text-ink text-[15px]">{c.city}</p>
              <p className="text-secondary text-[15px] font-medium">{c.role}</p>
              <p className="text-ink mt-0.5 text-[15px] leading-snug">{c.text}</p>
            </div>
          </li>
        ))}
        {list.length === 0 && (
          <li className="text-body col-span-full py-10 text-center text-sm">
            No contributors match.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setCity("");
                setRole("");
              }}
              className="text-secondary font-semibold underline underline-offset-2"
            >
              Clear filters
            </button>
          </li>
        )}
      </ul>

      <div className="mt-8 grid items-center gap-3 sm:grid-cols-3">
        <p className="text-ink text-xs italic">Illustrative profiles</p>
        <Link
          href="/leaderboard"
          className="text-secondary hover:text-primary inline-flex items-center gap-1.5 justify-self-center text-[15px] font-medium underline underline-offset-4 transition-colors"
        >
          View all contributors <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </>
  );
}
