// Single source for our cookbook prices (US list price in USD, from the KDP bookshelf).
// Change prices here only. Use null when the live price is not confirmed:
// pages then point readers to Amazon and structured data leaves the offer out.
type BookPrice = { paperback: string; kindle: string } | null;

export const BOOK_PRICES: Record<"tmt" | "smmc", BookPrice> = {
  // KDP bookshelf, 2026-12-24.
  tmt: { paperback: "16.99", kindle: "5.99" },
  // KDP showed "Live With unpublished changes" on 2026-12-24, so its figures may be drafts.
  smmc: null,
};

export function priceLine(book: "tmt" | "smmc"): string {
  const p = BOOK_PRICES[book];
  return p
    ? `Paperback $${p.paperback} · Kindle $${p.kindle}`
    : "Paperback and Kindle · See current price on Amazon";
}
