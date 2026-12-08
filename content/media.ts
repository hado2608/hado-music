import type { MediaItem } from "./types";

/**
 * To add a clip: copy a block, paste the TikTok URL, pick a shape, write alt
 * text. Then run `npm run thumbnails` to pull its cover image locally.
 *
 * shape controls how much grid it takes:
 *   "wide"   landscape        "tall"  portrait
 *   "square" even             "banner" short and wide
 */
export const media: MediaItem[] = [
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7612694937074666765",
    thumbnail: "/images/media/7612694937074666765.jpg",
    shape: "wide",
    alt: "Ha Do singing into a microphone at a club",
    featured: true,
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7595379215466253582",
    thumbnail: "/images/media/7595379215466253582.jpg",
    shape: "square",
    alt: "Ha Do performing “Save Your Love For Me”",
    featured: true,
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7624907941530864910",
    thumbnail: "/images/media/7624907941530864910.jpg",
    shape: "tall",
    alt: "Ha Do talking about learning to scat",
    featured: true,
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7604302076591541518",
    thumbnail: "/images/media/7604302076591541518.jpg",
    shape: "square",
    alt: "Ha Do performing with her band at Dizzy's",
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7617330022491213070",
    thumbnail: "/images/media/7617330022491213070.jpg",
    shape: "banner",
    alt: "Ha Do rehearsing with a pianist",
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7615036019380964622",
    thumbnail: "/images/media/7615036019380964622.jpg",
    shape: "tall",
    alt: "Ha Do singing a jazz standard",
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7596739905091423502",
    thumbnail: "/images/media/7596739905091423502.jpg",
    shape: "wide",
    alt: "Ha Do performing live with her quartet",
  },
];
