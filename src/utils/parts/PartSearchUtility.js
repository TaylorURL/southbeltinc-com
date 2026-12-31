import { parts } from '../../constants/parts/PartConstants';

// Free-text match on the name, brands, purpose and search phrases.
export function searchParts(query) {
  const term = query.trim().toLowerCase();
  if (!term) return parts;
  return parts.filter((part) =>
    [part.name, part.summary, part.description, ...part.brands, ...part.keywords]
      .join(' ')
      .toLowerCase()
      .includes(term)
  );
}
