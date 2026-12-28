/**
 * Content for the /about-us page.
 * Images are cropped from the About Us design comp (upscaled 2x); swap in originals with the same names.
 */

const img = (name: string) => `/images/about-us/${name}.jpg`;

export const aboutUsImages = {
  hero: img("hero"),
  story: img("story"),
  community: img("community"),
  rideBand: img("ride-band"),
};

export const aboutUsPillars = [
  {
    title: "The Good Biker App",
    text: "Tools to plan, track and manage your rides.",
    cta: "Explore the App",
    href: "/download",
    image: img("app"),
    alt: "Rider checking a route on the TGB app",
  },
  {
    title: "Clubs & Community",
    text: "Connect with fellow riders and local clubs.",
    cta: "Explore Clubs",
    href: "/clubs",
    image: img("clubs"),
    alt: "Club riders sharing tea at a ride stop",
  },
  {
    title: "Rides & Trails",
    text: "Discover roads, rides and events.",
    cta: "Explore Rides",
    href: "/trails",
    image: img("rides"),
    alt: "Rider on a coastal road",
  },
  {
    title: "Motorsport",
    text: "Celebrate performance and the spirit of racing with TGB Phoenix Rising.",
    cta: "Explore Motorsport",
    href: "/events",
    image: img("motorsport"),
    alt: "Racer leaning into a corner on track",
  },
];
