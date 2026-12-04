export const PUBLIC_BOOK_STATUSES = new Set(["published", "coming_soon"]);

const EXCLUDED_PUBLIC_SERIES = new Set([
  "space-troopers",
  "bawdlin-virtual-world",
  "familiar-magic",
  "powered-up",
]);
const EXCLUDED_PUBLIC_BOOK_SLUGS = new Set(["flying-saucers-and-chrome-plate"]);

function normalizedSeriesSlug(series) {
  if (!series) return "";
  if (typeof series.slug === "string" && series.slug.trim()) {
    return series.slug.trim().toLowerCase();
  }

  return String(series.name ?? "")
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function isPublicCatalogBook(book) {
  return (
    PUBLIC_BOOK_STATUSES.has(book.status ?? "") &&
    !EXCLUDED_PUBLIC_BOOK_SLUGS.has(book.slug ?? "") &&
    !EXCLUDED_PUBLIC_SERIES.has(normalizedSeriesSlug(book.series_id))
  );
}
