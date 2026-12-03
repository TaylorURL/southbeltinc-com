// Swaps the hyphen in model names like BP-14 for a non-breaking one so the name never splits across lines.
// Applied at render, so search, structured data and the crawl files keep the plain hyphen.
const MODEL = /\b([A-Z]{2,3})-(\d+|Series)\b/g;

export function keepModelsWhole(text) {
  return typeof text === 'string' ? text.replace(MODEL, '$1‑$2') : text;
}
