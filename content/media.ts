import type { MediaItem } from "./types";

/**
 * To add a clip: copy a block, paste the TikTok or Instagram URL, pick a
 * shape, write alt text. Then drop its cover image in public/images/media/ and point
 * `thumbnail` at it.
 *
 * shape controls how much grid it takes:
 *   "wide"   landscape        "tall"  portrait
 *   "square" even             "banner" short and wide
 */
export const media: MediaItem[] = [
  {
    type: "instagram",
    src: "https://www.instagram.com/p/DgoB2QLvs-X/",
    thumbnail: "/images/media/DgoB2QLvs-X.jpg",
    shape: "tall",
    alt: "Ha Do singing in a red dress with a band at Red Pavilion",
    featured: true,
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7612694937074666765",
    thumbnail: "/images/media/7612694937074666765.jpg",
    shape: "wide",
    alt: "Ha Do singing “You Go To My Head” live with a guitarist",
    featured: true,
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7595379215466253582",
    thumbnail: "/images/media/7595379215466253582.jpg",
    shape: "square",
    alt: "Ha Do performing “Save Your Love For Me” with bass and flute",
    featured: true,
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7624907941530864910",
    thumbnail: "/images/media/7624907941530864910.jpg",
    shape: "tall",
    alt: "Ha Do talking to camera: learning scatting, part 2",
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
    alt: "Ha Do talking to camera: scatting journal, part 3",
  },
  {
    type: "tiktok",
    src: "https://www.tiktok.com/@hatchalatte_/video/7615036019380964622",
    thumbnail: "/images/media/7615036019380964622.jpg",
    shape: "tall",
    alt: "Ha Do talking to camera: learning scatting, part 2",
  },
];
