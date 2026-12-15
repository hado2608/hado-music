import type { Show } from "./types";

/**
 * To add a date: copy a block and change the values. Dates are ISO
 * (YYYY-MM-DD). Past shows move to the archive on their own.
 *
 * NOTE: the site is a static export, so a date moves to "Previously" at
 * BUILD time, not on a timer. A date that has just passed stays put until
 * the next push to main rebuilds the site.
 */
export const shows: Show[] = [
  {
    date: "2026-10-24",
    venue: "Moondog HIFI",
    city: "Brooklyn, NY",
    note: "with the Alvin Liao Trio",
  },
  {
    date: "2026-06-24",
    venue: "Moondog HIFI",
    city: "Brooklyn, NY",
  },
  {
    date: "2026-06-09",
    venue: "Shrine",
    city: "Harlem, NY",
  },
  {
    date: "2026-05-17",
    venue: "Shrine",
    city: "Harlem, NY",
  },
];

const startOfToday = () => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

export const upcomingShows = (): Show[] =>
  shows
    .filter((s) => new Date(s.date) >= startOfToday())
    .sort((a, b) => a.date.localeCompare(b.date));

export const pastShows = (): Show[] =>
  shows
    .filter((s) => new Date(s.date) < startOfToday())
    .sort((a, b) => b.date.localeCompare(a.date));
