import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";

const description = "Choose kimchi, gochujang, doenjang or miso and find two recipes to cook with the jar you already have.";

export const metadata: Metadata = {
  title: "What to Cook with Kimchi, Miso, Gochujang or Doenjang",
  description,
  alternates: { canonical: "/pantry-match" },
};

const jars = [
  {
    id: "kimchi",
    name: "Kimchi",
    recipes: [
      { slug: "kimchi-fried-rice-korean-bokkeumbap", name: "Kimchi fried rice", detail: "For leftover rice and an egg. Chop the kimchi small so it seasons every bite." },
      { slug: "kimchi-quesadilla", name: "Kimchi quesadilla", detail: "For tortillas and melting cheese. Drain the chopped kimchi to help the tortilla crisp." },
    ],
    next: { href: "/journal/kimchi-quesadilla-dinner-for-two", label: "Get the printable quesadilla dinner card" },
  },
  {
    id: "gochujang",
    name: "Gochujang",
    recipes: [
      { slug: "gochujang-pasta", name: "Gochujang pasta", detail: "For dried pasta. Whisk the paste into the sauce so the heat spreads evenly." },
      { slug: "gochujang-salmon-rice-bowl", name: "Gochujang salmon rice bowl", detail: "For salmon, rice and a cucumber. Make the quick pickles while the rice cooks." },
    ],
    next: { href: "/journal/how-to-choose-gochujang-for-glazes", label: "Compare gochujang pastes for cooking" },
  },
  {
    id: "doenjang",
    name: "Doenjang",
    recipes: [
      { slug: "doenjang-carbonara", name: "Doenjang carbonara", detail: "For pasta, eggs and Pecorino. Whisk the paste into the egg mixture before it meets the hot pasta." },
      { slug: "korean-doenjang-jjigae-classic", name: "Doenjang jjigae", detail: "For tofu, zucchini and mushrooms. The paste seasons the broth as the vegetables simmer." },
    ],
    next: { href: "/journal/what-is-doenjang-korean-fermented-soybean-paste", label: "Read the doenjang buying and cooking guide" },
  },
  {
    id: "miso",
    name: "Miso",
    recipes: [
      { slug: "miso-mushroom-tagliatelle", name: "Miso mushroom tagliatelle", detail: "For mushrooms, pasta and cream. Brown the mushrooms first to concentrate their flavor." },
      { slug: "japanese-miso-eggplant-nasu-dengaku", name: "Miso-glazed eggplant", detail: "For aubergine and a sweet glaze. Score the cut faces so the eggplant cooks evenly." },
    ],
    next: { href: "/journal/japanese-pantry-starter-kit-what-to-buy-first", label: "See where miso fits in a Japanese pantry" },
  },
];

export default function PantryMatchPage() {
  return (
    <section className="bg-paper py-12 md:py-20">
      <Container>
        <header className="max-w-3xl">
          <h1 className="font-display text-display-1 text-ink">What can I cook with this jar?</h1>
          <p className="mt-5 max-w-prose font-body text-lg text-ink/75">
            Pick the ingredient you have. Each section gives you two dinners and tells you what else to pull from the fridge.
          </p>
          <nav aria-label="Choose an ingredient" className="mt-7 flex flex-wrap gap-3">
            {jars.map((jar) => (
              <a
                key={jar.id}
                href={`#${jar.id}`}
                className="border border-ink/40 bg-white px-4 py-2 font-ui text-sm text-ink hover:border-vermillion hover:text-vermillion focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {jar.name}
              </a>
            ))}
          </nav>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {jars.map((jar) => (
            <section
              key={jar.id}
              id={jar.id}
              aria-labelledby={`${jar.id}-name`}
              className="scroll-mt-28 border border-hairline bg-white p-5 target:border-vermillion sm:p-7"
            >
              <h2 id={`${jar.id}-name`} className="font-display text-3xl text-ink">{jar.name}</h2>
              <ul className="mt-4 divide-y divide-hairline">
                {jar.recipes.map((recipe) => (
                  <li key={recipe.slug} className="py-3">
                    <Link
                      href={`/recipes/${recipe.slug}`}
                      className="font-display text-xl text-ink underline underline-offset-4 hover:text-vermillion"
                    >
                      {recipe.name}
                    </Link>
                    <p className="mt-2 font-body text-base text-ink/75">{recipe.detail}</p>
                  </li>
                ))}
              </ul>
              <Link href={jar.next.href} className="mt-4 inline-block font-body text-sm text-ink underline underline-offset-4 hover:text-vermillion">
                {jar.next.label}
              </Link>
            </section>
          ))}
        </div>

        <section aria-labelledby="more-dinners" className="mt-10 border-t border-hairline pt-7">
          <h2 id="more-dinners" className="font-display text-2xl text-ink">More dinners from the same pantry</h2>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-3 font-body text-base text-ink">
            <li><Link href="/seoul-meets-mexico-city" className="underline underline-offset-4 hover:text-vermillion">Preview Seoul Meets Mexico City</Link></li>
            <li><Link href="/tokyo-meets-tuscany" className="underline underline-offset-4 hover:text-vermillion">Preview Tokyo Meets Tuscany</Link></li>
            <li><Link href="/recipes" className="underline underline-offset-4 hover:text-vermillion">Browse all recipes</Link></li>
          </ul>
        </section>
      </Container>
    </section>
  );
}
