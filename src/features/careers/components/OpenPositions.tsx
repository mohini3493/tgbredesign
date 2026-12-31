"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ArrowRight, ChevronDown, Search } from "lucide-react";
import { applyHref, openRoles } from "../careers-page";

const departments = [...new Set(openRoles.map((r) => r.department))];

/** "Open positions": role list with a text search and a department filter. */
export function OpenPositions() {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("");

  const roles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return openRoles.filter(
      (r) =>
        (!department || r.department === department) &&
        (!q || [r.title, r.department, r.location].some((v) => v.toLowerCase().includes(q))),
    );
  }, [query, department]);

  return (
    <section
      id="open-positions"
      aria-labelledby="open-positions-title"
      className="scroll-mt-24 pt-6"
    >
      <div className="flex flex-col gap-4 md:flex-row md:items-center">
        <h2
          id="open-positions-title"
          className="font-jakarta text-ink flex-1 text-[32px] leading-none font-bold tracking-tight"
        >
          Open positions
        </h2>
        <label className="focus-within:border-secondary flex h-[30px] items-center gap-2.5 rounded-[6px] border border-[#9aa3ad] bg-white px-3 md:w-[274px]">
          <Search className="text-ink size-4 shrink-0" aria-hidden />
          <span className="sr-only">Search roles</span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search roles"
            className="text-ink w-full bg-transparent text-[13px] outline-none placeholder:text-[#3d4651]"
          />
        </label>
        <label className="focus-within:border-secondary relative flex h-[30px] items-center rounded-[6px] border border-[#9aa3ad] bg-white md:ml-4 md:w-[222px]">
          <span className="sr-only">Department</span>
          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="text-ink h-full w-full appearance-none bg-transparent pr-8 pl-3 text-[13px] outline-none"
          >
            <option value="">Department</option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
          <ChevronDown
            className="text-ink pointer-events-none absolute right-2.5 size-4"
            aria-hidden
          />
        </label>
      </div>

      <ul className="mt-3 divide-y divide-[#d5dae0] border-b border-[#d5dae0]">
        {roles.map((r) => (
          <li key={r.title} className="flex items-center gap-4 py-2.5">
            <div className="flex-1">
              <h3 className="font-jakarta text-ink text-lg leading-tight font-bold">{r.title}</h3>
              <p className="text-ink mt-0.5 text-[13px]">
                {[r.department, r.location, r.type].join(" · ")}
              </p>
            </div>
            <Link
              href={applyHref(r.title)}
              className="text-secondary hover:text-primary inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              View role <ArrowRight className="size-4" aria-hidden />
              <span className="sr-only">: {r.title}</span>
            </Link>
          </li>
        ))}
        {roles.length === 0 && (
          <li className="text-body py-6 text-center text-sm">
            No roles match.{" "}
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setDepartment("");
              }}
              className="text-secondary font-semibold underline underline-offset-2"
            >
              Clear filters
            </button>
          </li>
        )}
      </ul>
      <p className="text-ink mt-4 text-[11px] italic">Illustrative job listings</p>
    </section>
  );
}
