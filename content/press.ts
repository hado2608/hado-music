import type { PressQuote, PressPhoto } from "./types";

/** The press page stays hidden from the nav until there is material here. */
export const quotes: PressQuote[] = [];
export const photos: PressPhoto[] = [];
export const techRider: string | undefined = undefined;

export const hasPressKit = () =>
  quotes.length > 0 || photos.length > 0 || Boolean(techRider);
