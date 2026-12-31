/**
 * Content for the /contributors page. Images are cropped from the Community Contributors design comp
 * (upscaled); swap in originals with the same names. Profiles are illustrative, as the design labels them.
 */

const img = (name: string) => `/images/contributors/${name}.jpg`;

export const contributorsImages = { hero: img("hero"), ways: img("ways") };

export type Contributor = {
  name: string;
  city: string;
  role: string;
  text: string;
  image: string;
};

export const contributors: Contributor[] = [
  {
    name: "Meera Rao",
    city: "Bengaluru",
    role: "Trail Contributor",
    text: "Shared trail details and local riding tips.",
    image: img("meera"),
  },
  {
    name: "Arjun Mehta",
    city: "Mumbai",
    role: "Club Leader",
    text: "Introduced local clubs to the TGB app.",
    image: img("arjun"),
  },
  {
    name: "Kavya Nair",
    city: "Chennai",
    role: "Content Creator",
    text: "Created app walkthroughs and rider stories.",
    image: img("kavya"),
  },
  {
    name: "Rohan Iyer",
    city: "Bengaluru",
    role: "City Leader",
    text: "Helped onboard riders and organise meetups.",
    image: img("rohan"),
  },
];

export const contributionWays = [
  { title: "Help us build a better app", text: "Test features and share useful feedback." },
  { title: "Grow the riding community", text: "Introduce riders, clubs and local communities." },
  { title: "Share the roads you know", text: "Contribute trail details and local knowledge." },
  { title: "Tell rider stories", text: "Share experiences, photos and practical insights." },
];

export const contributionSteps = [
  "Get in touch",
  "Tell us how you'd like to help",
  "Contribute to the community",
];

export const contributeHref = "/contact?subject=Become%20a%20contributor";
export const nominateHref = "/contact?subject=Nominate%20a%20rider";
