/** Shared shapes for everything under content/. A typo here is a build error. */

export interface NavItem {
  label: string;
  href: string;
  /** Hidden from navigation while false — use for pages with no content yet. */
  enabled: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Track {
  n: number;
  title: string;
  duration?: string;
}

export interface Album {
  title: string;
  /** ISO date, e.g. "2027-02-14". */
  releaseDate: string;
  cover?: { src: string; alt: string };
  presaveUrl?: string;
  blurb?: string;
  tracklist: Track[];
  credits?: { role: string; name: string }[];
  /** Flips every "Pre-save" to "Listen now" without a layout change. */
  isOut: boolean;
}

export interface Show {
  /** ISO date, e.g. "2027-02-08". */
  date: string;
  time?: string;
  venue: string;
  city: string;
  ticketUrl?: string;
  note?: string;
  soldOut?: boolean;
}

export interface MediaItem {
  /**
   * "tiktok"    embeds on hover and links out
   * "instagram" static poster that links out — Instagram's embed is a white
   *             card with header, likes and caption, with no way to turn it off
   * "video"     plays a self-hosted file in place
   */
  type: "tiktok" | "instagram" | "video";
  /** TikTok or Instagram post URL, or a path like "/videos/clip.mp4". */
  src: string;
  /** The thumbnail's real pixel size. Keeps the masonry from jumping while
   *  images load. ./scripts/measure-media.sh fills these in. */
  w: number;
  h: number;
  alt: string;
  /** Poster frame. Required in practice for "video" so nothing shows black. */
  thumbnail?: string;
  /** Overrides where a click goes. Omit on "video" to play in place. */
  href?: string;
  featured?: boolean;
}

export interface PressQuote {
  quote: string;
  source: string;
  url?: string;
}

export interface PressPhoto {
  src: string;
  alt: string;
  credit?: string;
  downloadUrl: string;
  dimensions: string;
}
