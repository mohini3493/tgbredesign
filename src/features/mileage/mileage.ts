/**
 * Mileage maths and content for the /mileage-calculator page.
 * Images are cropped from the Mileage Calculator design comp (upscaled 2x); the fuel brand logo
 * on the pump was removed. Swap in originals with the same names.
 */

export const mileageImages = {
  hero: "/images/mileage/hero.jpg",
  rideCost: "/images/mileage/ride-cost.jpg",
  tripMeter: "/images/mileage/trip-meter.jpg",
};

export type MileageResult = { kmpl: number; totalCost: number | null; costPerKm: number | null };

/** km per litre, and costs when a price per litre is given. Null when the inputs can't produce a result. */
export function calculateMileage(
  distanceKm: number,
  fuelL: number,
  pricePerL?: number,
): MileageResult | null {
  if (!(distanceKm > 0) || !(fuelL > 0)) return null;
  const kmpl = distanceKm / fuelL;
  const hasPrice = pricePerL !== undefined && pricePerL > 0;
  const totalCost = hasPrice ? fuelL * pricePerL : null;
  return { kmpl, totalCost, costPerKm: totalCost === null ? null : totalCost / distanceKm };
}

/** The example ride used across the page (240 km on 8 L at ₹100/L). */
export const sampleInputs = { distanceKm: 240, fuelL: 8, pricePerL: 100 };

export const fullTankSteps = [
  "Fill the tank and reset your trip meter.",
  "Ride, then refill to the same level.",
  "Enter the distance and litres refilled.",
];
