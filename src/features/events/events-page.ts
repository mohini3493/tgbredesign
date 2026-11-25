/**
 * Content for the /events page: categories, showcase events, highlights and gallery.
 * Shaped like API data so the showcase can later come from the events service (filtered by category).
 */

const unsplash = (id: string, w = 900, extra = "") =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop${extra}`;
const face = (id: string) => unsplash(id, 96, "&h=96&crop=faces");

const faces = [
  face("1757744705465-ea08b0ddc38a"),
  face("1789500381106-ba13068a6520"),
  face("1741363863033-2d68f0bd9fde"),
];

export type EventCategory = { id: string; label: string };

export const eventCategories: EventCategory[] = [
  { id: "all", label: "All Events" },
  { id: "rides", label: "Rides & Meetups" },
  { id: "track", label: "Track Days" },
  { id: "festivals", label: "Festivals & Rallies" },
  { id: "club", label: "Club Events" },
  { id: "brand", label: "Brand Activations" },
  { id: "training", label: "Training & Workshops" },
  { id: "charity", label: "Charity Rides" },
];

export type ShowcaseEvent = {
  id: string;
  title: string;
  category: string;
  /** Pill text on the card */
  tag: string;
  date: { month: string; day: string };
  location: string;
  image: string;
  going: number;
  avatars: string[];
};

/** Sorted by date; every category has at least one event so no filter comes up empty. */
export const showcaseEvents: ShowcaseEvent[] = [
  { id: "e1", title: "Nandi Hills Sunrise Ride", category: "rides", tag: "Ride", date: { month: "Dec", day: "06" }, location: "Bengaluru, Karnataka", image: unsplash("1758090524309-199d4588e225"), going: 120, avatars: faces },
  { id: "e2", title: "TGB Track Experience", category: "track", tag: "Track Day", date: { month: "Dec", day: "13" }, location: "MMRT, Chennai", image: "/images/hero/slide-1.webp", going: 64, avatars: faces },
  { id: "e3", title: "Rider Music Festival 2026", category: "festivals", tag: "Festival", date: { month: "Dec", day: "19" }, location: "Vagator, Goa", image: unsplash("1687181493462-0ca5d5627285"), going: 320, avatars: faces },
  { id: "e4", title: "Spiti Expedition 2027", category: "club", tag: "Club Ride", date: { month: "Jun", day: "20" }, location: "Spiti Valley, Himachal Pradesh", image: unsplash("1653844573020-71f77a0ccb8c"), going: 48, avatars: faces },
  { id: "e5", title: "Coorg Monsoon Meetup", category: "rides", tag: "Meetup", date: { month: "Jan", day: "10" }, location: "Coorg, Karnataka", image: unsplash("1572782252655-9c8771392601"), going: 86, avatars: faces },
  { id: "e6", title: "Adventure Gear Demo Day", category: "brand", tag: "Brand Activation", date: { month: "Jan", day: "17" }, location: "Pune, Maharashtra", image: unsplash("1621958776520-ed4c553222f3"), going: 140, avatars: faces },
  { id: "e7", title: "Off-road Skills Workshop", category: "training", tag: "Workshop", date: { month: "Jan", day: "24" }, location: "Kolad, Maharashtra", image: unsplash("1701599346665-88d37f67fed0"), going: 36, avatars: faces },
  { id: "e8", title: "Ride for Little Hearts", category: "charity", tag: "Charity Ride", date: { month: "Feb", day: "01" }, location: "Hyderabad, Telangana", image: unsplash("1700891591563-5327de496cfd"), going: 210, avatars: faces },
  { id: "e9", title: "Rann Utsav Rally", category: "festivals", tag: "Rally", date: { month: "Feb", day: "07" }, location: "Kutch, Gujarat", image: unsplash("1536295243470-d7cba4efab7b"), going: 95, avatars: faces },
  { id: "e10", title: "Bangalore Bikers Anniversary", category: "club", tag: "Club Event", date: { month: "Feb", day: "21" }, location: "Bengaluru, Karnataka", image: unsplash("1762696782497-2b39df0f4523"), going: 180, avatars: faces },
];

export const highlights = [
  { month: "Jan", day: "26", title: "Republic Day Freedom Ride", location: "Multiple Cities", tag: "Ride" },
  { month: "Feb", day: "14", title: "TGB Community Day", location: "Pune, Maharashtra", tag: "Community" },
  { month: "Mar", day: "08", title: "Women Who Ride", location: "Bengaluru, Karnataka", tag: "Meetup" },
  { month: "Mar", day: "21", title: "Moto Film Night", location: "Delhi NCR", tag: "Culture" },
];

/** Event cities on the "Events across India" map: lon/lat projected to the shared 0–300 India map space. */
export const eventCities = (
  [
    [77.6, 12.97], // Bengaluru
    [73.9, 15.4], // Goa
    [72.88, 19.08], // Mumbai
    [73.86, 18.52], // Pune
    [80.27, 13.08], // Chennai
    [78.48, 17.39], // Hyderabad
    [77.2, 28.6], // Delhi
    [75.8, 26.9], // Jaipur
    [77.19, 32.24], // Manali
    [69.86, 23.73], // Kutch
    [88.36, 22.57], // Kolkata
    [91.74, 26.14], // Guwahati
    [76.27, 9.93], // Kochi
    [78.03, 30.32], // Dehradun
  ] as const
).map(([lon, lat]) => [(lon - 68) * 10, (37.5 - lat) * 10] as const);

export const moments = [
  { src: unsplash("1762696782497-2b39df0f4523", 600), alt: "Riders celebrating at a mountain stupa stop" },
  { src: unsplash("1700891591563-5327de496cfd", 600), alt: "Group ride on a mountain highway" },
  { src: unsplash("1687181493462-0ca5d5627285", 600), alt: "Sportbikes lined up at a track event" },
  { src: unsplash("1658985416866-d059ee62dafd", 600), alt: "Rider portrait on their motorcycle" },
  { src: unsplash("1621958776520-ed4c553222f3", 600), alt: "Racers lined up at the start" },
  { src: unsplash("1579010461011-47920f63d8d4", 600), alt: "Riders crossing a high-altitude plateau" },
];

export const eventsImages = {
  hero: "/images/hero/slide-2.webp",
  gear: unsplash("1621958776520-ed4c553222f3", 1200),
  organize: unsplash("1670644654521-6fbfffeaba87", 2400),
};
