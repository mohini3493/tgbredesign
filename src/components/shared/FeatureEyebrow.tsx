import type { LucideIcon } from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconType = LucideIcon | ComponentType<SVGProps<SVGSVGElement>>;

/** Orange icon | blue label: the section eyebrow on the app feature pages. */
export function FeatureEyebrow({
  icon: Icon,
  children,
  className,
  as: Tag = "p",
  id,
}: {
  icon: IconType;
  children: ReactNode;
  className?: string;
  as?: "p" | "h2";
  id?: string;
}) {
  return (
    <Tag id={id} className={cn("flex items-center gap-3.5", className)}>
      <Icon className="text-primary size-9 shrink-0" strokeWidth={1.8} aria-hidden />
      <span className="h-7 w-px bg-current opacity-40" aria-hidden />
      <span className="font-display text-secondary text-2xl leading-none font-bold uppercase md:text-[28px]">
        {children}
      </span>
    </Tag>
  );
}

/** Big bold section headline used next to FeatureEyebrow. */
export const featureHeadline =
  "text-[34px] leading-[1.02] font-extrabold tracking-tight md:text-[44px]";
