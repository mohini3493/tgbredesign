/**
 * Content for the /cities page. Shaped like API data so the cities service can replace it later.
 * Images are cropped from the Cities design comp (upscaled, baked-in names removed).
 */

const img = (name: string) => `/images/cities/index/${name}.jpg`;

export type Region = "north" | "south" | "west" | "east" | "central";

export const regions: { id: Region | "all"; label: string }[] = [
  { id: "all", label: "All Cities" },
  { id: "north", label: "North" },
  { id: "south", label: "South" },
  { id: "west", label: "West" },
  { id: "east", label: "East" },
  { id: "central", label: "Central" },
];

export type RidingCity = {
  slug: string;
  name: string;
  region: Region;
  clubs: number;
  rides: number;
  riders: string;
  image: string;
};

export const ridingCities: RidingCity[] = [
  {
    slug: "bengaluru",
    name: "Bengaluru",
    region: "south",
    clubs: 18,
    rides: 86,
    riders: "9.2K",
    image: img("city-bengaluru"),
  },
  {
    slug: "delhi",
    name: "Delhi NCR",
    region: "north",
    clubs: 14,
    rides: 71,
    riders: "8.6K",
    image: img("city-delhi-ncr"),
  },
  {
    slug: "mumbai",
    name: "Mumbai",
    region: "west",
    clubs: 12,
    rides: 65,
    riders: "7.9K",
    image: img("city-mumbai"),
  },
  {
    slug: "pune",
    name: "Pune",
    region: "west",
    clubs: 10,
    rides: 49,
    riders: "6.1K",
    image: img("city-pune"),
  },
  {
    slug: "chennai",
    name: "Chennai",
    region: "south",
    clubs: 8,
    rides: 36,
    riders: "4.8K",
    image: img("city-chennai"),
  },
  {
    slug: "hyderabad",
    name: "Hyderabad",
    region: "south",
    clubs: 9,
    rides: 42,
    riders: "5.7K",
    image: img("city-hyderabad"),
  },
  {
    slug: "kolkata",
    name: "Kolkata",
    region: "east",
    clubs: 6,
    rides: 28,
    riders: "3.9K",
    image: img("city-kolkata"),
  },
  {
    slug: "bhopal",
    name: "Bhopal",
    region: "central",
    clubs: 5,
    rides: 22,
    riders: "2.8K",
    image: img("city-bhopal"),
  },
  {
    slug: "indore",
    name: "Indore",
    region: "central",
    clubs: 5,
    rides: 21,
    riders: "2.7K",
    image: img("city-indore"),
  },
];

export const citiesStats = [
  { value: "20+", label: "Active Cities" },
  { value: "100+", label: "Clubs" },
  { value: "500+", label: "Rides & Events" },
  { value: "120+", label: "Trails Nearby" },
  { value: "50K+", label: "Riders & Growing" },
];

export const citiesImages = {
  hero: img("hero"),
  moreCities: img("more-cities"),
  indiaMap: img("india-map"),
  appRiders: img("app-riders"),
  appPhone: img("app-phone"),
};
