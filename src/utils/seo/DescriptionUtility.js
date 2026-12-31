// Returns the lead with the longest tail that keeps it inside the ~160-character snippet cut,
// or the lead alone when none fits.
export function fitDescription(lead, ...tails) {
  const base = lead.trim().replace(/\s+/g, ' ');
  const fitted = tails
    .map((tail) => `${base} ${tail.trim()}`)
    .filter((text) => text.length <= 160)
    .sort((a, b) => b.length - a.length);
  return fitted[0] || base;
}
