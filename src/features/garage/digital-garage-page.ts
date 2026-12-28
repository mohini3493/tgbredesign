/**
 * Content for the /digital-garage page (the app's garage feature).
 * Shaped like API data: bikes, a service log entry and renewals can later come from the garage service.
 */

const img = (name: string) => `/images/digital-garage/${name}.jpg`;

export type BikeStatus = "due" | "ok";

export const garageBikes = [
  {
    id: "himalayan-450",
    name: "Himalayan 450",
    image: img("himalayan-450"),
    status: "due",
    statusLabel: "PUC due soon",
  },
  {
    id: "classic-350",
    name: "Classic 350",
    image: img("classic-350"),
    status: "ok",
    statusLabel: "Up to date",
  },
] as const satisfies {
  id: string;
  name: string;
  image: string;
  status: BikeStatus;
  statusLabel: string;
}[];

export const lastService = {
  bike: garageBikes[0],
  date: "12 Dec 2026",
  odometerKm: 8500,
  work: ["Engine oil changed", "Air filter replaced"],
  totalCost: 2400,
};

export const renewals = [
  { id: "puc", title: "Pollution certificate (PUC)", due: "15 Jan 2027" },
  { id: "insurance", title: "Insurance policy", due: "18 Feb 2027" },
  { id: "rc", title: "Registration (RC)", due: "20 Jun 2028" },
];

export const garageFaqs = [
  {
    q: "Can I add more than one motorcycle?",
    a: "Yes. Add every bike you own to your garage and switch between them to see each one's service history and renewals.",
  },
  {
    q: "How do I log a service?",
    a: "Open the bike in your garage, tap Log service and enter the date, odometer reading, cost and the parts replaced.",
  },
  {
    q: "Which renewals can I track?",
    a: "Your pollution certificate (PUC), insurance policy and registration (RC). Set a reminder and we'll nudge you before each one expires.",
  },
];

export const digitalGarageImages = {
  hero: "https://images.unsplash.com/photo-1661215477041-ec4501e00042?w=2400&q=80&auto=format&fit=crop",
  // Cropped from the Digital Garage design comp. Swap in a full-resolution original with the same name.
  mechanic: img("mechanic"),
  ride: "/images/hero/slide-2.webp",
};
