import type { NavItem, SocialLink } from "./types";

export const site = {
  name: "Ha Do",
  tagline: "NYC-based jazz singer",
  description: "NYC-based jazz vocalist. Debut album arriving February 2027.",
  email: "hado.sings@gmail.com",
  /** Single source for metadataBase, canonical and OG URLs. */
  url: "https://hadomusic.com",
  copyrightYear: 2026,
  /** Small italic line under the copyright. Leave empty to hide it. */
  footerNote: "",
};

export const socials: SocialLink[] = [
  { label: "instagram", href: "https://www.instagram.com/hado.sings/" },
  { label: "tiktok", href: "https://www.tiktok.com/@hatchalatte_/" },
];

/**
 * Set `enabled: true` to put an entry in the navigation.
 *
 * The visible entries are anchors into the home page, not separate pages:
 * the whole site reads as one scroll, so "contact" should drop you at the
 * footer rather than load a new route. Each href must match an `id` on the
 * home page — #about and #shows are Sections, #contact is the footer. The
 * leading "/" matters: it keeps the link working from /about and the other
 * standalone routes, which still exist and are still reachable by URL.
 *
 * Sections carry `scroll-mt-20` so the fixed header does not cover the
 * heading on arrival.
 */
export const nav: NavItem[] = [
  // Turn on once album.ts has a title — the page is empty until then.
  { label: "music", href: "/music", enabled: false },
  { label: "shows", href: "/#shows", enabled: false },
  { label: "about", href: "/#about", enabled: true },
  { label: "press", href: "/press", enabled: false },
  { label: "contact", href: "/#contact", enabled: true },
];

export const visibleNav = () => nav.filter((n) => n.enabled);
