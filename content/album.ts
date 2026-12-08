import type { Album } from "./types";

/**
 * The album section stays hidden until `title` is filled in, so this file is
 * safe to leave half-finished. Fill the rest in as it is confirmed.
 */
export const album: Album = {
  title: "",                    // e.g. "Someone To Watch Over Me"
  releaseDate: "2027-02-14",    // the real date, when you have it
  cover: undefined,             // { src: "/images/album/cover.jpg", alt: "..." }
  presaveUrl: undefined,        // pre-save / pre-order link
  blurb: undefined,             // two or three sentences for the hero
  tracklist: [],                // { n: 1, title: "...", duration: "3:42" }
  credits: [],                  // { role: "Piano", name: "..." }
  isOut: false,                 // flip to true on release day
};

export const hasAlbum = () => album.title.trim().length > 0;
