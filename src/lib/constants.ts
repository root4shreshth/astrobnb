export const SITE_NAME = "AstroBnB";
export const SITE_URL = "https://astrobnb.ca";
export const SITE_DESCRIPTION =
  "We manage your short-term rentals so you earn passive income.";

export const NAV_LINKS = [
  { label: "How It Works", href: "#process" },
  { label: "Services", href: "#services" },
  { label: "Why Short-Term", href: "#comparison" },
  { label: "Trust & Safety", href: "#trust" },
  { label: "Contact", href: "#contact" },
] as const;

export const SECTION_IDS = {
  hero: "hero",
  services: "services",
  comparison: "comparison",
  process: "process",
  trust: "trust",
  calculator: "calculator",
  cta: "cta",
} as const;
