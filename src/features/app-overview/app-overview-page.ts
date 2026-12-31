/**
 * Content for the /app overview page: one row per app feature, each linking to its feature page.
 * Images are cropped from the App overview design comps (upscaled). Text and cards that were baked
 * into the photos were removed and are drawn in HTML. Swap in originals with the same names.
 */

const img = (name: string) => `/images/app/${name}.jpg`;

export const appImages = {
  hero: img("hero"),
  clubs: img("clubs"),
  clubAvatar: img("club-avatar"),
  ridePlanner: img("ride-planner"),
  liveRidePhone: img("live-ride-phone"),
  rideTracker: img("ride-tracker"),
  expenses: img("expenses"),
  garage: img("garage"),
  clubManagement: img("club-management"),
};

export const featuredClub = { name: "Bengaluru Weekend Riders", location: "Bengaluru, Karnataka" };

export const plannedRide = { name: "Nandi Hills Ride", meeting: "6 AM", flagOff: "6:30 AM" };

export const sharedExpenses = [
  { label: "Fuel", amount: 900, kind: "fuel" },
  { label: "Breakfast", amount: 840, kind: "food" },
] as const;

export const mileageExample = { distanceKm: 240, fuelL: 8 };

export const lastServiceTag = "Oil change · 8,500 km";

/** Member counts over recent months for the club growth sparkline. */
export const memberGrowth = [42, 48, 53, 61, 66, 74];
