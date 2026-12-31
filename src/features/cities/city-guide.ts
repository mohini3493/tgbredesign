/**
 * City guide content for /cities/[slug]. Only Bengaluru has a guide so far; other cities show "Coming soon".
 * Shaped like API data so a city guide service can replace it later.
 * Bengaluru images are cropped from the city page design comp (upscaled, baked-in labels removed).
 */

const img = (city: string, name: string) => `/images/cities/${city}/${name}.jpg`;

/** Cities in the switcher bar, in display order. */
export const guideCities = [
  { slug: "bengaluru", name: "Bengaluru" },
  { slug: "delhi", name: "Delhi" },
  { slug: "mumbai", name: "Mumbai" },
  { slug: "pune", name: "Pune" },
  { slug: "hyderabad", name: "Hyderabad" },
  { slug: "chennai", name: "Chennai" },
  { slug: "varanasi", name: "Varanasi" },
];

export type GuideEvent = {
  title: string;
  kind: "ride" | "event";
  date: { day: string; date: string; month: string };
  meta: string[];
  /** Route shown as "From → To" when present (rides). */
  route?: [string, string];
  image: string;
};

export type CityGuide = {
  slug: string;
  name: string;
  tagline: string;
  hero: string;
  cta: string;
  events: GuideEvent[];
  clubs: { name: string; tags: string[]; logo: string }[];
  riders: { name: string; tags: string[]; avatar: string }[];
  trails: {
    name: string;
    kind: string;
    icon: "scenic" | "hill" | "waterfall";
    distance: string;
    image: string;
  }[];
  stores: {
    title: string;
    text: string;
    icon: "gear" | "service" | "rentals";
    href: string;
    image: string;
  }[];
};

const blr = (name: string) => img("bengaluru", name);

const bengaluru: CityGuide = {
  slug: "bengaluru",
  name: "Bengaluru",
  tagline: "Find local clubs, weekend rides and roads worth waking up for.",
  hero: blr("hero"),
  cta: blr("ride-with-your-city"),
  events: [
    {
      title: "Nandi Hills Sunrise Ride",
      kind: "ride",
      date: { day: "Sun", date: "09", month: "Feb" },
      route: ["Bengaluru", "Nandi Hills"],
      meta: ["~120 km", "Group ride"],
      image: blr("event-nandi-hills-sunrise-ride"),
    },
    {
      title: "Sunday Breakfast Run",
      kind: "ride",
      date: { day: "Sun", date: "16", month: "Feb" },
      meta: ["Bengaluru", "~70 km", "Social ride, breakfast stop"],
      image: blr("event-sunday-breakfast-run"),
    },
    {
      title: "Motorcycle Photography Workshop",
      kind: "event",
      date: { day: "Sat", date: "22", month: "Feb" },
      meta: ["Bengaluru", "The Good Biker Hub, Indiranagar"],
      image: blr("event-photography-workshop"),
    },
  ],
  clubs: [
    {
      name: "Bengaluru Trail Riders",
      tags: ["Trails", "Off-road", "Adventure"],
      logo: blr("club-bengaluru-trail-riders"),
    },
    {
      name: "Deccan Tourers",
      tags: ["Long rides", "Touring", "Exploration"],
      logo: blr("club-deccan-tourers"),
    },
    {
      name: "City Classics",
      tags: ["Classic bikes", "City rides", "Community"],
      logo: blr("club-city-classics"),
    },
  ],
  riders: [
    {
      name: "Asha R.",
      tags: ["Adventure", "Trails", "Weekend escapes"],
      avatar: blr("rider-asha"),
    },
    {
      name: "Karthik M.",
      tags: ["Touring", "Highway rides", "Long trips"],
      avatar: blr("rider-karthik"),
    },
    {
      name: "Rohan S.",
      tags: ["City rides", "Photography", "Bike culture"],
      avatar: blr("rider-rohan"),
    },
  ],
  trails: [
    {
      name: "Nandi Hills",
      kind: "Scenic Ride",
      icon: "scenic",
      distance: "~60 km from Bengaluru",
      image: blr("trail-nandi-hills"),
    },
    {
      name: "Savandurga",
      kind: "Hill Ride",
      icon: "hill",
      distance: "~50 km from Bengaluru",
      image: blr("trail-savandurga"),
    },
    {
      name: "Shivanasamudra",
      kind: "Waterfall Ride",
      icon: "waterfall",
      distance: "~135 km from Bengaluru",
      image: blr("trail-shivanasamudra"),
    },
  ],
  stores: [
    {
      title: "Riding Gear",
      text: "Helmets, jackets, gloves and more",
      icon: "gear",
      href: "/marketplace/accessories",
      image: blr("store-riding-gear"),
    },
    {
      title: "Motorcycle Service",
      text: "Service, repairs, accessories and upgrades",
      icon: "service",
      href: "/garage",
      image: blr("store-motorcycle-service"),
    },
    {
      title: "Bike Rentals",
      text: "Rent a motorcycle for your next ride",
      icon: "rentals",
      href: "/marketplace/rentals",
      image: blr("store-bike-rentals"),
    },
  ],
};

/** Guides by slug. "bangalore" is the slug the cities API uses. */
export const cityGuides: Record<string, CityGuide> = { bengaluru, bangalore: bengaluru };
