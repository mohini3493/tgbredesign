import Link from "next/link";
import {
  ArrowDown,
  ArrowUp,
  BedDouble,
  Camera,
  Check,
  ChevronLeft,
  CircleEllipsis,
  Coins,
  Database,
  Ellipsis,
  FileText,
  Fuel,
  Plus,
  UserRound,
  Utensils,
  Wallet,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { Container } from "@/components/layout/Container";
import { FeatureEyebrow, featureHeadline } from "@/components/shared/FeatureEyebrow";
import { SmartImage } from "@/components/shared/SmartImage";
import { StoreBadges } from "@/components/shared/StoreBadges";
import { ButtonLink } from "@/components/ui/button";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { PhoneFrame } from "@/features/partnership/components/PhoneMockups";
import { cn } from "@/lib/utils";
import {
  expenseCategories,
  expenseImages,
  logSteps,
  sharedPoints,
  type ExpenseCategory,
} from "../expense-manager-page";

type IconType = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

/** Toll booth with a raised barrier (no lucide equivalent). */
function TollIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      <path d="M4 21V11a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v10" />
      <path d="M3 21h8" />
      <path d="M6 13h2" />
      <path d="M10 12.5 21 6.5" stroke="#ff7723" strokeWidth={2.4} />
      <path d="M14 10.3l1.2 2.1M17.4 8.4l1.2 2.1" stroke="#fff" strokeWidth={1.2} />
    </svg>
  );
}

const categoryIcons: Record<ExpenseCategory, IconType> = {
  fuel: Fuel,
  food: Utensils,
  toll: TollIcon,
  lodging: BedDouble,
  repairs: Wrench,
  other: CircleEllipsis,
};

const display = "font-display uppercase font-extrabold leading-[0.92]";

/* ---------- Hero ---------- */

export function ExpenseHero() {
  return (
    <section
      aria-labelledby="expense-title"
      className="relative isolate overflow-hidden bg-[#0b1a33]"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[56%]">
        <SmartImage
          src={expenseImages.hero}
          alt=""
          fill
          priority
          sizes="(min-width: 768px) 56vw, 100vw"
          className="object-cover object-[40%_45%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1a33_0%,rgba(11,26,51,0.6)_14%,rgba(11,26,51,0)_35%)] max-md:bg-[#0b1a33]/80" />
      </div>

      <Container className="py-8 md:min-h-[560px] md:py-10">
        <nav aria-label="Breadcrumb">
          <ol className="font-display flex items-center gap-1.5 text-lg font-semibold text-white uppercase">
            <li>
              <Link href="/" className="hover:text-primary transition-colors">
                Home
              </Link>
            </li>
            <li aria-hidden>&gt;</li>
            <li>
              <Link href="/download" className="hover:text-primary transition-colors">
                App
              </Link>
            </li>
            <li aria-hidden>&gt;</li>
            <li aria-current="page">Expense Manager</li>
          </ol>
        </nav>
        <p className="font-display mt-7 text-2xl leading-none font-bold text-[#4fb3f0] uppercase md:text-[27px]">
          Motorcycle trip expense manager
        </p>
        <h1
          id="expense-title"
          className={cn(display, "mt-3 text-6xl text-white md:text-7xl lg:text-[64px]")}
        >
          Ride together.
          <br />
          <span className="text-primary italic">Keep expenses clear.</span>
        </h1>
        <p className="mt-5 max-w-[400px] text-xl leading-snug text-white/95">
          Log trip costs, submit receipts and keep track of what you paid and what you&apos;re owed.
        </p>
        <AppPromptZone className="mt-6 inline-flex">
          <ButtonLink
            href="/download"
            className="bg-primary hover:bg-primary-hover font-display h-13 rounded-[8px] border-2 border-white/80 px-6 text-2xl"
          >
            Get The Good Biker App
          </ButtonLink>
        </AppPromptZone>
        <StoreBadges className="mt-5" />
      </Container>
    </section>
  );
}

/* ---------- Every ride has its expenses ---------- */

export function ExpenseCategories() {
  return (
    <section aria-labelledby="categories-title" className="bg-white pt-5 pb-8">
      <Container>
        <h2 id="categories-title" className={cn(featureHeadline, "md:text-[46px]")}>
          Every ride has its expenses.
        </h2>
        <ul className="mt-6 grid grid-cols-3 gap-y-6 md:grid-cols-6 md:divide-x md:divide-[#cfd6de]">
          {expenseCategories.map((c) => {
            const Icon = categoryIcons[c.id];
            return (
              <li key={c.id} className="flex flex-col items-center gap-3 px-2">
                <Icon
                  className={cn("size-14", c.id === "other" ? "text-primary" : "text-secondary")}
                  strokeWidth={1.8}
                />
                <span className="font-display text-ink text-2xl font-bold uppercase">
                  {c.label}
                </span>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Log expenses ---------- */

const fieldLabel = "mt-3 text-[8px] font-semibold tracking-wider text-[#8a919c] uppercase";

function SubmitClaimScreen() {
  return (
    <div className="flex h-[calc(100%-18px)] flex-col px-3.5 pt-3 pb-3">
      <div className="text-ink relative text-center">
        <ChevronLeft className="absolute top-0.5 left-0 size-4" />
        <p className="text-[12px] font-bold">Submit Claim</p>
        <p className="text-[7px] tracking-wider text-[#8a919c] uppercase">Add a ride expense</p>
      </div>
      <div className="mt-3 rounded-[12px] bg-[#1a9be6] px-3 py-3 text-white">
        <p className="flex items-center gap-1.5 text-[7px] font-semibold tracking-wider uppercase">
          Amount <span className="rounded-full bg-white/25 px-1.5 py-px">INR</span>
        </p>
        <p className="mt-1 text-[22px] leading-none font-bold">₹ 0</p>
        <p className="mt-2.5 text-[8px]">Enter the amount you paid</p>
      </div>
      <p className={fieldLabel}>Subject</p>
      <p className="mt-1 rounded-[8px] bg-[#f3f5f8] px-2.5 py-1.5 text-[8px] text-[#9aa1ab]">
        e.g. Fuel on outbound
      </p>
      <p className={fieldLabel}>Category</p>
      <ul className="mt-1.5 flex flex-wrap gap-1.5 text-[8px] font-medium">
        {expenseCategories.map((c) => {
          const Icon = categoryIcons[c.id] === CircleEllipsis ? Ellipsis : categoryIcons[c.id];
          const active = c.id === "fuel";
          return (
            <li
              key={c.id}
              className={cn(
                "flex items-center gap-1 rounded-full border px-2 py-1",
                active
                  ? "border-[#f5c66b] bg-[#fff4dc] text-[#b26b00]"
                  : "text-ink border-[#e2e6eb]",
              )}
            >
              <Icon className="size-2.5" strokeWidth={2} />
              {c.label}
            </li>
          );
        })}
      </ul>
      <p className={fieldLabel}>Receipt</p>
      <p className="mt-1 flex items-center gap-1.5 rounded-[8px] border border-dashed border-[#9ccff2] px-2.5 py-2 text-[8px] font-medium text-[#1a9be6]">
        <Camera className="size-3" /> Attach a photo of the receipt
      </p>
      <p className={fieldLabel}>Notes (optional)</p>
      <p className="mt-1 h-9 rounded-[8px] bg-[#f3f5f8] px-2.5 py-1.5 text-[8px] text-[#9aa1ab]">
        Any context that helps approvers…
      </p>
      <p className="mt-1 text-right text-[7px] text-[#9aa1ab]">0 / 250</p>
      <p className="mt-auto flex items-center justify-center gap-1 rounded-full bg-[#b9dcf5] py-2 text-[9px] font-semibold text-white">
        <Check className="size-3" /> Submit for Approval
      </p>
    </div>
  );
}

export function ExpenseLog() {
  return (
    <section aria-labelledby="log-title" className="overflow-hidden bg-white pb-4">
      <Container className="grid items-start gap-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1fr)] lg:gap-10">
        <PhoneFrame className="mx-auto w-[300px] max-w-full rounded-[40px] p-[7px] ring-2 ring-[#c8ccd2]">
          <SubmitClaimScreen />
        </PhoneFrame>

        <div className="md:pt-6">
          <FeatureEyebrow icon={FileText}>Log expenses</FeatureEyebrow>
          <h2 id="log-title" className={cn(featureHeadline, "mt-5 md:text-[50px]")}>
            Log an expense
            <br />
            on the go.
          </h2>
          <ul className="mt-5 space-y-3">
            {logSteps.map((step) => (
              <li key={step} className="text-ink flex items-start gap-4 text-xl font-semibold">
                <Check
                  className="text-secondary mt-0.5 size-7 shrink-0"
                  strokeWidth={2.6}
                  aria-hidden
                />
                <span className="max-w-[300px] leading-snug">{step}</span>
              </li>
            ))}
          </ul>
          <div className="relative mt-4 aspect-[446/194] w-[calc(100%+8%)] -translate-x-[8%] overflow-hidden rounded-r-[12px]">
            <SmartImage
              src={expenseImages.receipt}
              alt="Hill Cafe receipt for tea and Maggi, ₹200, next to riding gloves and a helmet"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,#fff_0%,rgba(255,255,255,0)_14%)]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ---------- Track shared expenses ---------- */

function OwedIcon({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center", className)} aria-hidden>
      <ArrowUp className="text-primary -mr-1 size-7" strokeWidth={2.4} />
      <ArrowDown className="text-secondary size-7" strokeWidth={2.4} />
    </span>
  );
}

const pointIcons: Record<(typeof sharedPoints)[number]["id"], IconType> = {
  pool: Database,
  paid: UserRound,
  owed: OwedIcon,
};

function ExpensesScreen() {
  return (
    <div className="flex h-[calc(100%-18px)] flex-col px-3.5 pt-3 pb-3">
      <div className="text-ink relative text-center">
        <ChevronLeft className="absolute top-0.5 left-0 size-4" />
        <p className="text-[12px] font-bold">Expenses</p>
        <p className="text-[7px] tracking-wider text-[#8a919c] uppercase">Year end ride</p>
      </div>
      <div className="mt-3 flex items-start justify-between rounded-[12px] bg-[linear-gradient(135deg,#1747a6,#0e2f74)] px-3 py-3 text-white">
        <div>
          <p className="flex items-center gap-1.5 text-[7px] font-semibold tracking-wider uppercase">
            Total pool <span className="rounded-full bg-white/25 px-1.5 py-px">INR</span>
          </p>
          <p className="mt-1.5 text-[20px] leading-none font-bold">₹ 0</p>
          <p className="mt-2 text-[8px] text-white/85">0 claims · 0 approved · ₹ 0</p>
        </div>
        <span className="mt-2 grid size-8 place-items-center rounded-full bg-white/20">
          <Wallet className="size-4" />
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {[
          ["You paid", "text-ink"],
          ["You are owed", "text-[#18a058]"],
        ].map(([label, tone]) => (
          <div
            key={label}
            className="rounded-[10px] border border-l-[3px] border-[#e2e6eb] border-l-[#18a058] px-2.5 py-2"
          >
            <p className="text-[6.5px] font-semibold tracking-wider text-[#8a919c] uppercase">
              {label}
            </p>
            <p className={cn("mt-0.5 text-[13px] font-bold", tone)}>₹ 0</p>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 rounded-full bg-[#f1f4f8] p-0.5 text-center text-[8px] font-medium text-[#4a5260]">
        <span className="text-secondary rounded-full bg-white py-1 font-bold shadow-sm">All</span>
        <span className="py-1">My Claims</span>
        <span className="py-1">Balances</span>
      </div>
      <div className="mt-6 flex flex-col items-center text-center">
        <span className="bg-secondary-tint text-secondary grid size-9 place-items-center rounded-full text-[15px] font-bold">
          ?
        </span>
        <p className="text-ink mt-2 text-[10px] font-bold">No claims yet</p>
        <p className="mt-0.5 text-[7px] text-[#6b7380]">
          Be the first to add an expense from this ride.
        </p>
      </div>
      <p className="mt-auto flex items-center justify-center gap-1 rounded-full bg-[#1a9be6] py-2.5 text-[10px] font-semibold text-white">
        <Plus className="size-3.5" /> Submit Claim
      </p>
    </div>
  );
}

export function ExpenseShared() {
  return (
    <section aria-labelledby="shared-title" className="bg-[#e9f2fb] py-8">
      <Container className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
        <div>
          <FeatureEyebrow icon={Coins}>Track shared expenses</FeatureEyebrow>
          <h2 id="shared-title" className={cn(featureHeadline, "mt-5 md:text-[50px]")}>
            Know who paid
            <br />
            what.
          </h2>
          <p className="text-ink mt-3 max-w-[420px] text-xl leading-snug">
            View the ride&apos;s shared expense pool, check your claims and see your balance.
          </p>
          <ul className="mt-6 space-y-4">
            {sharedPoints.map((p) => {
              const Icon = pointIcons[p.id];
              return (
                <li key={p.id} className="flex items-start gap-4">
                  <span className="text-secondary grid size-16 shrink-0 place-items-center rounded-[10px] bg-[#d6e8f8]">
                    <Icon className="size-9" strokeWidth={1.8} />
                  </span>
                  <span>
                    <span className="font-display text-ink block text-2xl leading-tight font-bold">
                      {p.title}
                    </span>
                    <span className="text-ink block max-w-[230px] text-[17px] leading-snug">
                      {p.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        <PhoneFrame className="mx-auto w-[300px] max-w-full rounded-[40px] p-[7px] ring-2 ring-[#c8ccd2]">
          <ExpensesScreen />
        </PhoneFrame>
      </Container>
    </section>
  );
}

/* ---------- From fuel stops to the final destination ---------- */

export function ExpenseFuelBand() {
  return (
    <section
      aria-labelledby="fuel-band-title"
      className="relative isolate overflow-hidden bg-[#0b1a33]"
    >
      <div className="absolute inset-y-0 right-0 -z-10 w-full md:w-[40%]">
        <SmartImage
          src={expenseImages.fuelBand}
          alt=""
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-[60%_50%]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#0b1a33_0%,rgba(11,26,51,0)_30%)] max-md:bg-[#0b1a33]/75" />
      </div>
      <Container className="py-6 md:py-8">
        <h2
          id="fuel-band-title"
          className="font-display text-4xl leading-none font-extrabold tracking-tight text-white italic md:text-[42px]"
        >
          From fuel stops to the final destination.
        </h2>
        <p className="mt-2 text-xl text-white/95">
          Keep the ride&apos;s expense records together in the app.
        </p>
      </Container>
    </section>
  );
}
