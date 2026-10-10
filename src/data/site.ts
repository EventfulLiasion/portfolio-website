/**
 * Site-wide profile constants — filled in from the owner's resume.
 */
export const site = {
  name: "Shloka Deep",
  handle: "EventfulLiasion",
  role: "Computer Science graduate · Software developer",
  tagline: "I build software to understand how systems work.",
  github: "https://github.com/EventfulLiasion",
  email: "shlokadeep0@gmail.com",
  phoneDisplay: "9153320869",
  phoneHref: "tel:+919153320869",
  linkedin: "https://linkedin.com/in/shloka-deep",
  leetcode: "https://leetcode.com/EventfulLiasion",
} as const;

export const navLinks = [
  { label: "Play", href: "#play" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
