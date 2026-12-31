import type { ElevationProfile } from "@/components/shared/ElevationChart";

/**
 * Content for the /ride-tracker page (the app's ride recording feature).
 * Images are cropped from the Ride Tracker design comp (upscaled, baked-in text removed);
 * swap in originals with the same names.
 */

const img = (name: string) => `/images/ride-tracker/${name}.jpg`;

export const rideTrackerImages = {
  hero: img("hero"),
  phoneMap: img("phone-map"),
  replayMap: img("replay-map"),
  lean: img("lean"),
};

export const liveRide = { speedKmh: 54, time: "2h 36m" };

export const replayRide = {
  name: "Nandi Hills Loop",
  distanceKm: 112,
  time: "2h 36m",
  total: "2:36:00",
  progress: 0.28,
};

/** Nandi Hills Loop elevation (0–1 along the route → metres). */
export const replayProfile: ElevationProfile = [
  [0, 830],
  [0.06, 860],
  [0.12, 900],
  [0.18, 950],
  [0.24, 1000],
  [0.3, 980],
  [0.36, 1060],
  [0.42, 1120],
  [0.48, 1180],
  [0.54, 1230],
  [0.58, 1290],
  [0.62, 1260],
  [0.66, 1360],
  [0.7, 1420],
  [0.73, 1475],
  [0.76, 1440],
  [0.8, 1350],
  [0.84, 1260],
  [0.88, 1160],
  [0.92, 1060],
  [0.96, 950],
  [1, 900],
];

export const lean = { left: 28, right: 31 };

export type RideKind = "solo" | "group";

export type PastRide = {
  id: string;
  name: string;
  kind: RideKind;
  distanceKm: number;
  time: string;
  image: string;
};

export const pastRides: PastRide[] = [
  {
    id: "nandi-hills-loop",
    name: "Nandi Hills Loop",
    kind: "solo",
    distanceKm: 112,
    time: "2h 36m",
    image: img("nandi-hills"),
  },
  {
    id: "coorg-weekend",
    name: "Coorg Weekend",
    kind: "group",
    distanceKm: 278,
    time: "5h 48m",
    image: img("coorg"),
  },
];

export const rideTrackerFaqs = [
  {
    q: "What does the ride tracker record?",
    a: "Your route, distance, ride time and speed, plus elevation and lean angles, from the moment you start a ride until you stop it.",
  },
  {
    q: "Can I review my route after a ride?",
    a: "Yes. Every ride is saved to My Rides, where you can replay the route alongside its elevation profile and lean analysis.",
  },
  {
    q: "Can I share my ride summary?",
    a: "Tap the share button on any ride to send a summary card with the route map, distance and time to friends or your club.",
  },
];
