/**
 * Content for the /group-ride-tracking page (the app's live group ride feature).
 * Images are cropped from the Group Ride Tracking design comp (upscaled, baked-in text removed);
 * swap in originals with the same names.
 */

const img = (name: string) => `/images/group-ride/${name}.jpg`;

export const groupRideImages = {
  hero: img("hero"),
  groupMap: img("group-map"),
  phoneMap: img("phone-map"),
  fuelStop: img("fuel-stop"),
};

export type RideStatus = "marshal" | "break" | "fuel";

export const ridingTogether: {
  name: string;
  avatar: string;
  status: RideStatus;
  statusLabel: string;
  updated: string;
}[] = [
  {
    name: "Arjun",
    avatar: img("rider-arjun"),
    status: "marshal",
    statusLabel: "Marshal",
    updated: "2 min ago",
  },
  {
    name: "Priya",
    avatar: img("rider-priya"),
    status: "break",
    statusLabel: "Taking a break",
    updated: "5 min ago",
  },
  {
    name: "Kabir",
    avatar: img("rider-kabir"),
    status: "fuel",
    statusLabel: "Low on fuel",
    updated: "1 min ago",
  },
];

export type QuickUpdate = "way" | "break" | "fuel" | "ahead" | "help";

export const quickUpdates: { id: QuickUpdate; label: string }[] = [
  { id: "way", label: "On my way" },
  { id: "break", label: "Taking a break" },
  { id: "fuel", label: "Low on fuel" },
  { id: "ahead", label: "Going ahead" },
  { id: "help", label: "Need help" },
];

export const groupRideFaqs = [
  {
    q: "How does the group map work?",
    a: "Everyone on the ride shares their position while the ride is live. The map shows each rider along the route, with the time their location last updated.",
  },
  {
    q: "How do I share a ride update?",
    a: "When you're parked, open the ride and tap Share an update. Pick a status like Taking a break or Low on fuel and the whole group sees it.",
  },
  {
    q: "Where can I find the ride marshal?",
    a: "Open the Riding together list. The marshal is tagged at the top, with their latest update and position on the map.",
  },
];
