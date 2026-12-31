/**
 * Content for the /ride-analytics page (the app's ride summary feature).
 * Images are cropped from the Ride Analytics design comp (upscaled 2x); swap in originals with the same names.
 */

const img = (name: string) => `/images/ride-analytics/${name}.jpg`;

export const rideAnalyticsImages = {
  hero: img("hero"),
  phoneMap: img("phone-map"),
  westernGhats: img("western-ghats"),
  lean: img("lean"),
  routeMap: img("route-map"),
};

/** The sample ride shown across the page. */
export const sampleRide = {
  name: "Western Ghats Loop",
  distanceKm: 120,
  rideTimeH: 3,
  avgSpeedKmh: 40,
  maxElevationM: 1842,
  leanLeft: 24,
  leanRight: 29,
  leanCount: 46,
  replay: { elapsed: "0:52:18", total: "3:00:00", progress: 0.4 },
};

/** Elevation profile (0–1 along the route → metres). Drawn as an area chart. */
export const elevationProfile: [number, number][] = [
  [0, 620],
  [0.05, 700],
  [0.1, 760],
  [0.16, 820],
  [0.22, 800],
  [0.28, 900],
  [0.34, 1000],
  [0.4, 1080],
  [0.46, 1120],
  [0.52, 1300],
  [0.57, 1500],
  [0.62, 1640],
  [0.66, 1560],
  [0.7, 1700],
  [0.74, 1842],
  [0.78, 1760],
  [0.82, 1620],
  [0.86, 1500],
  [0.9, 1380],
  [0.94, 1160],
  [0.97, 1020],
  [1, 900],
];

export const rideAnalyticsFaqs = [
  {
    q: "What ride statistics can I see?",
    a: "Every recorded ride shows distance, ride time, average speed, elevation gain and your lean angles, alongside the route on a map.",
  },
  {
    q: "What does lean count mean?",
    a: "It's how many times you leaned into a bend past a set angle during the ride, so you can see how twisty the road really was.",
  },
  {
    q: "Can I replay a past ride?",
    a: "Yes. Open any ride in your history and tap Replay to watch your route play back alongside its elevation profile.",
  },
];
