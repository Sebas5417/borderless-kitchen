/** Significant editorial updates; original publication dates remain intact. */
const EDITORIAL_UPDATES: Record<string, string> = {
  "best-korean-bbq-grill-pan-for-home": "2026-12-29",
  "best-hot-pot-setup-for-home-electric-vs-induction-vs-butane": "2026-12-29",
  "korean-bbq-cuts-guide": "2026-12-29",
  "korean-samgyupsal-guide-pork-belly-bbq": "2026-12-29",
  "sake-substitute-in-cooking-what-to-use-when-you-dont-have-sake": "2026-12-28",
  "best-japanese-cookbooks-for-home-cooks": "2026-11-03",
  "best-italian-cookbooks-for-home-cooks": "2026-11-03",
  "best-mexican-cookbooks-for-home-cooks": "2026-11-03",
  "best-korean-cookbooks-for-home-cooks": "2026-11-03",
};
export function storyModifiedAt(story: { slug: string; date: string }): string {
  return EDITORIAL_UPDATES[story.slug] ?? story.date;
}
