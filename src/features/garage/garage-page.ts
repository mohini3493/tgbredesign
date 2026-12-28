/**
 * Content for the /garage page: bike categories, the motorcycle directory and garage features.
 * Shaped like API data so the directory can later come from a bikes service (filtered by category).
 */

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export type BikeCategory = "adventure" | "touring" | "street" | "cruiser" | "sport" | "classic";

export const bikeCategories: { id: BikeCategory | "all"; label: string }[] = [
  { id: "all", label: "All Bikes" },
  { id: "adventure", label: "Adventure" },
  { id: "touring", label: "Touring" },
  { id: "street", label: "Street" },
  { id: "cruiser", label: "Cruiser" },
  { id: "sport", label: "Sport" },
  { id: "classic", label: "Classic" },
];

export type GarageBike = {
  id: string;
  name: string;
  brand: string;
  category: BikeCategory;
  idealUse: string;
  image: string;
};

export const garageBikes: GarageBike[] = [
  {
    id: "royal-enfield-himalayan-450",
    name: "Royal Enfield Himalayan 450",
    brand: "Royal Enfield",
    category: "adventure",
    idealUse: "Trails, touring, mixed terrain",
    image: unsplash("1670644654521-6fbfffeaba87"),
  },
  {
    id: "ktm-390-adventure",
    name: "KTM 390 Adventure",
    brand: "KTM",
    category: "adventure",
    idealUse: "Long rides, light off-road",
    image: unsplash("1558980664-3a031cf67ea8"),
  },
  {
    id: "triumph-speed-400",
    name: "Triumph Speed 400",
    brand: "Triumph",
    category: "street",
    idealUse: "City rides, weekend getaways",
    image: unsplash("1621958776520-ed4c553222f3"),
  },
  {
    id: "royal-enfield-classic-350",
    name: "Royal Enfield Classic 350",
    brand: "Royal Enfield",
    category: "classic",
    idealUse: "City commutes, relaxed rides",
    image: unsplash("1687181493462-0ca5d5627285"),
  },
  {
    id: "bajaj-dominar-400",
    name: "Bajaj Dominar 400",
    brand: "Bajaj",
    category: "touring",
    idealUse: "Highway touring, long rides",
    image: unsplash("1579010461011-47920f63d8d4"),
  },
  {
    id: "tvs-apache-rr-310",
    name: "TVS Apache RR 310",
    brand: "TVS",
    category: "sport",
    idealUse: "Spirited rides, track days",
    image: unsplash("1700891591563-5327de496cfd"),
  },
];

export const featuredBike = {
  id: "royal-enfield-himalayan-450",
  name: "Royal Enfield Himalayan 450",
  description:
    "A versatile adventure motorcycle built for real-world exploration, from city roads to mountain trails.",
  image: unsplash("1670644654521-6fbfffeaba87", 1400),
};

export const overviewTopics = [
  { id: "specs", title: "Specifications", text: "Key specs, dimensions and core details" },
  { id: "usage", title: "Ideal Usage", text: "Best suited ride conditions and rider profile" },
  { id: "issues", title: "Common Issues", text: "Frequently reported minor issues" },
  { id: "maintenance", title: "Maintenance Tips", text: "Basic care, service and upkeep guidance" },
] as const;

export const garageFeatures = [
  { id: "add", title: "Add your bike", text: "Add and manage your motorcycles securely" },
  { id: "service", title: "Service reminders", text: "Get timely service and upkeep reminders" },
  { id: "stats", title: "Ride stats", text: "Track your rides, distances and usage" },
  {
    id: "history",
    title: "Ownership history",
    text: "Maintain service, parts and key ownership records",
  },
] as const;

export const garageImages = {
  // Cropped from the Garage design comp. Swap in full-resolution originals with the same names.
  hero: "/images/garage/hero.jpg",
  gear: "/images/garage/gear.jpg",
  cta: "/images/garage/ride-ready.jpg",
};
