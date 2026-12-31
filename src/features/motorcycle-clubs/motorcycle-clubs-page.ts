/**
 * Content for the /motorcycle-clubs app feature page. Images are cropped from the Motorcycle Clubs
 * design comp (upscaled; baked text and store badges removed from the hero). Swap in originals with
 * the same names.
 */

const img = (name: string) => `/images/motorcycle-clubs/${name}.jpg`;

export const motorcycleClubsImages = {
  hero: img("hero"),
  profile: img("profile"),
  sundayRide: img("sunday-ride"),
};

/** Clubs shown in the phone mock-up in the hero. */
export const phoneClubs = [
  { name: "Bengaluru Weekend Riders", city: "Bengaluru", image: img("phone-bengaluru") },
  { name: "Deccan Tourers", city: "Pune", image: img("phone-deccan") },
];

/** Sample clubs for the "Who rides near me?" search. */
export const nearbyClubs = [
  { name: "Nandi Riders", city: "Bengaluru", style: "Weekend rides", image: img("nandi") },
  { name: "Southbound", city: "Bengaluru", style: "Touring", image: img("southbound") },
  {
    name: "Deccan Tourers",
    city: "Pune",
    style: "Long-distance touring",
    image: img("phone-deccan"),
  },
];

export const sundayRide = {
  title: "Nandi Hills Breakfast Ride",
  city: "Bengaluru",
  meeting: "6:00 AM",
  flagOff: "6:30 AM",
};

/** Club profile built on the site today; the "View club profile" button opens it. */
export const sampleClubHref = "/clubs/bangalore-bikers";

export const clubsFaqs = [
  {
    q: "How do I find a club in my city?",
    a: "Open Clubs in the TGB app and search for your city. You'll see local clubs with their riding style, members and upcoming rides.",
  },
  {
    q: "Can I join more than one club?",
    a: "Yes. Join as many clubs as you like; My Clubs keeps them together so you can follow every club's rides.",
  },
  {
    q: "Where can I see upcoming club rides?",
    a: "Each club profile lists its upcoming rides with the meeting point and flag-off time. Your joined rides also appear in Events.",
  },
];
