/** Streaming and platform links. Leave a value undefined to hide it. */
export const links = {
  spotify: undefined as string | undefined,
  appleMusic: undefined as string | undefined,
  youtube: undefined as string | undefined,
  bandcamp: undefined as string | undefined,
};

export const hasLinks = () => Object.values(links).some(Boolean);
