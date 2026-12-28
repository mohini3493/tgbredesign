import { Building2, Gauge, Luggage, Mountain, type LucideIcon } from "lucide-react";
import { MotorcycleIcon } from "@/components/shared/MotorcycleIcon";
import type { BikeCategory } from "../garage-page";

const icons: Record<BikeCategory, LucideIcon | typeof MotorcycleIcon> = {
  adventure: Mountain,
  touring: Luggage,
  street: Building2,
  cruiser: MotorcycleIcon,
  sport: Gauge,
  classic: MotorcycleIcon,
};

export function CategoryIcon({
  category,
  className,
}: {
  category: BikeCategory;
  className?: string;
}) {
  const Icon = icons[category];
  return <Icon className={className} strokeWidth={1.6} aria-hidden />;
}
