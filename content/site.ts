import type { NavItem, SocialLink } from "./types";

export const site = {
  name: "Ha Do",
  tagline: "NYC-based jazz singer",
  description: "NYC-based jazz vocalist. Debut album arriving February 2027.",
  email: "hado.sings@gmail.com",
  /** Single source for metadataBase, canonical and OG URLs. */
  url: "https://hado2608.github.io/hado-music",
  copyrightYear: 2026,
  /** Small italic line under the copyright. Leave empty to hide it. */
  footerNote: "",
};

export const socials: SocialLink[] = [
  { label: "instagram", href: "https://www.instagram.com/hado.sings/" },
  { label: "tiktok", href: "https://www.tiktok.com/@hatchalatte_/" },
];

/**
 * Set `enabled: true` to put a page in the navigation. Pages stay hidden
 * until they have real content, so the nav never offers an empty room.
 */
export const nav: NavItem[] = [
  // Turn on once album.ts has a title — the page is empty until then.
  { label: "music", href: "/music", enabled: false },
  { label: "shows", href: "/shows", enabled: false },
  { label: "about", href: "/about", enabled: true },
  { label: "press", href: "/press", enabled: false },
  { label: "contact", href: "/contact", enabled: true },
];

export const visibleNav = () => nav.filter((n) => n.enabled);
