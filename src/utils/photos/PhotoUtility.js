import { photos } from '../../constants/photos/PhotoConstants';

// Returns an img's attributes for a named photo, with the second cut as the fallback source.
// Throws on an unknown name, so a missing photo fails where it is used.
export function photo(name) {
  const entry = photos[name];
  if (!entry) throw new Error(`No photo named ${name}`);
  const { widths, width, height } = entry;
  const fallback = widths[Math.min(1, widths.length - 1)];
  return {
    src: `/photos/${name}-${fallback}.webp`,
    srcSet: widths.map((w) => `/photos/${name}-${w}.webp ${w}w`).join(', '),
    width,
    height,
  };
}
