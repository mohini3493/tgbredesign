/**
 * Content for the /careers page. Images are cropped from the Careers design comp (upscaled 2x);
 * swap in originals with the same names. The job listings are illustrative, as the design labels them.
 */

export const careersImages = {
  hero: "/images/careers/hero.jpg",
  impact: "/images/careers/impact.jpg",
};

export const careersValues = [
  {
    title: "Build for riders",
    text: "Create practical products that improve the riding experience.",
    accent: "orange",
  },
  { title: "Bring people together", text: "Help strengthen a growing community.", accent: "blue" },
  { title: "Own your ideas", text: "Turn curiosity into meaningful work.", accent: "orange" },
] as const;

export const impactAreas = [
  { title: "Product & Engineering", text: "Build the technology behind better rides." },
  { title: "Community & Partnerships", text: "Connect clubs, riders and partners." },
  { title: "Brand & Creative", text: "Tell stories and create memorable experiences." },
];

export type OpenRole = { title: string; department: string; location: string; type: string };

export const openRoles: OpenRole[] = [
  {
    title: "Product Designer",
    department: "Product & Design",
    location: "Bengaluru",
    type: "Full-time",
  },
  {
    title: "Community Growth Executive",
    department: "Community & Partnerships",
    location: "India",
    type: "Full-time",
  },
  {
    title: "Mobile App Developer",
    department: "Engineering",
    location: "India",
    type: "Full-time",
  },
];

export const journeySteps = [
  { title: "Apply", text: "Share your profile." },
  { title: "Connect", text: "An introductory conversation." },
  { title: "Explore the role", text: "Discuss your skills and interests." },
  { title: "Next steps", text: "Hear back from the team." },
];

/** Where "View role" and "Share your profile" go until there is an application form. */
export const applyHref = (role?: string) =>
  role ? `/contact?subject=${encodeURIComponent(`Careers: ${role}`)}` : "/contact?subject=Careers";
