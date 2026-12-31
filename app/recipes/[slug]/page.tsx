import { BirriaBookLink } from "@/components/cta/BirriaCampaignLinks";
import { BookBuyingPanel } from "@/components/cta/BookBuyingPanel";
import { cookbookForCuisine, FEATURED_RECIPE_OFFERS } from "@/lib/cookbookOffers";
import { PDF_COOKBOOKS } from "@/lib/pdfCookbooks";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { allFreeRecipes, allPantryEntries, allStories } from "contentlayer/generated";
import { Container } from "@/components/layout/Container";
import { ProseLayout } from "@/components/editorial/ProseLayout";
import { MDXContent } from "@/components/MDXContent";
import { AmazonCTA } from "@/components/cta/AmazonCTA";
import { ArticleAffiliateNotice, ShopPantry } from "@/components/cta/ShopPantry";
import { shoppableIngredientsFor } from "@/lib/storyPantry";
import { GuideCallout } from "@/components/cta/GuideCallout";
import { guidesFor } from "@/lib/storyGuides";
import { EmailCaptureCTA } from "@/components/cta/EmailCaptureCTA";
import { EditorialImage } from "@/components/media/EditorialImage";
import { parseRecipeIngredients, parseRecipeInstructions, parseRecipeVariants } from "@/lib/recipeSchema";
import { breadcrumbJson } from "@/lib/breadcrumbSchema";
import { hubFor } from "@/lib/cuisines";
import { fitTitle, fitDescription } from "@/lib/seoMeta";

export async function generateStaticParams() {
  return allFreeRecipes.map((r) => ({ slug: r.slug }));
}

/** "PT3H20M" → "3 hr 20 min", "PT45M" → "45 min". */
function formatDuration(iso: string): string {
  const m = iso.match(/^PT(?:(\d+)H)?(?:(\d+)M)?$/);
  if (!m) return iso;
  const parts: string[] = [];
  if (m[1]) parts.push(`${m[1]} hr`);
  if (m[2]) parts.push(`${m[2]} min`);
  return parts.join(" ") || iso;
}

/** Strip a manual "| Borderless Kitchen" suffix — the layout template already brands titles. */
function pageTitle(recipe: { metaTitle?: string; title: string }): string {
  const raw = recipe.metaTitle ?? `${recipe.title} Recipe`;
  return raw.replace(/\s*\|\s*Borderless Kitchen\s*$/i, "");
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const recipe = allFreeRecipes.find((r) => r.slug === slug);
  if (!recipe) return {};
  const title = pageTitle(recipe);
  const description = fitDescription(recipe.metaDescription ?? recipe.dek);
  return {
    title: fitTitle(title),
    description,
    alternates: { canonical: `/recipes/${recipe.slug}` },
    openGraph: {
      title,
      description,
      type: "article",
      url: `/recipes/${recipe.slug}`,
      images: recipe.heroImageSrc ? [{ url: recipe.heroImageSrc }] : [],
    },
    twitter: recipe.heroImageSrc
      ? { card: "summary_large_image", title, description, images: [recipe.heroImageSrc] }
      : undefined,
  };
}


export default async function RecipePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const recipe = allFreeRecipes.find((r) => r.slug === slug);
  if (!recipe) notFound();
  // Ingredients this recipe cooks with, unless it already links products inline.
  const shopIngredients = recipe.body.raw.includes("tag=borderlesskitchen-20")
    ? []
    : shoppableIngredientsFor(recipe.body.raw, allPantryEntries);
  // Buying guides this recipe's own text points at (2026-10-14).
  const now = new Date();
  const guideLinks = guidesFor(recipe.body.raw, "")
    .map((g) => allStories.find((st) => st.slug === g && new Date(st.date) <= now))
    .filter((g): g is (typeof allStories)[number] => Boolean(g))
    .map((g) => ({ slug: g.slug, title: g.title }));
  const matchedBook = cookbookForCuisine(recipe.cuisine);
  const pdfCookbook = PDF_COOKBOOKS.find((book) => book.id === recipe.bookSlug);

  const CookbookLink = recipe.slug === "birria-ramen" ? BirriaBookLink : Link;

  const recipeSchema = {
    "@context": "https://schema.org",
    "@type": "Recipe",
    name: recipe.title,
    description: recipe.dek,
    author: {
      "@type": "Person",
      name: "Sebastian Dri",
      url: "https://borderlesskitchenseries.com/about",
    },
    datePublished: recipe.date,
    ...(recipe.cookTime ? { cookTime: recipe.cookTime } : {}),
    ...(recipe.prepTime ? { prepTime: recipe.prepTime } : {}),
    totalTime: recipe.totalTime,
    recipeYield: recipe.recipeYield,
    recipeCategory: recipe.category,
    recipeCuisine: recipe.cuisine,
    // Ingredients + steps parsed from the page body so rich results can show
    // (2026-09-05). Omitted when a recipe uses a heading the parser doesn't know.
    ...(() => {
      const recipeIngredient = parseRecipeIngredients(recipe.body.raw);
      const recipeInstructions = parseRecipeInstructions(recipe.body.raw);
      return {
        ...(recipeIngredient.length ? { recipeIngredient } : {}),
        ...(recipeInstructions.length ? { recipeInstructions } : {}),
      };
    })(),
    ...(recipe.targetKeyword || recipe.tags?.length
      ? { keywords: [recipe.targetKeyword, ...(recipe.tags ?? [])].filter(Boolean).join(", ") }
      : {}),
    ...(recipe.heroImageSrc
      ? { image: [new URL(recipe.heroImageSrc, "https://borderlesskitchenseries.com").href] }
      : {}),
    publisher: {
      "@type": "Organization",
      name: "Borderless Kitchen",
      url: "https://borderlesskitchenseries.com",
    },
  };

  const variants = parseRecipeVariants(recipe.body.raw);
  const structuredRecipe = variants.length ? {
    "@context": "https://schema.org",
    "@graph": variants.map((variant) => ({ ...recipeSchema, ...variant, name: "Miso Soup — " + variant.name })),
  } : recipeSchema;

  const cuisineHub = hubFor(recipe, allFreeRecipes);
  const breadcrumbLd = breadcrumbJson([
    { name: "Recipes", path: "/recipes" },
    { name: recipe.title, path: `/recipes/${recipe.slug}` },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredRecipe) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbLd }} />

      {/* Hero */}
      <section className="relative bg-charcoal-deep overflow-hidden" style={{ minHeight: "55vh" }}>
        <div className="absolute inset-0">
          {recipe.heroImageSrc ? (
            <Image
              src={recipe.heroImageSrc}
              alt={recipe.heroImageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center opacity-80"
            />
          ) : (
            <EditorialImage
              alt={recipe.heroImageAlt}
              aspect="hero-wide"
              slot={`recipe-hero-${recipe.slug}`}
              className="w-full h-full"
            />
          )}
          <div className="absolute inset-0 bg-charcoal-deep/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal-deep/90 via-charcoal-deep/45 to-charcoal-deep/35" />
        </div>

        <div className="relative z-10 flex flex-col justify-end" style={{ minHeight: "55vh" }}>
          <Container className="pb-12 md:pb-20 pt-32">
            <nav aria-label="Breadcrumb" className="mb-6">
              <Link
                href="/recipes"
                className="font-ui text-eyebrow uppercase text-paper/50 hover:text-paper/80 transition-colors duration-300"
              >
                ← Recipes
              </Link>
            </nav>
            <div className="flex flex-wrap items-center gap-4 mb-4">
              {cuisineHub ? (
                <Link
                  href={`/recipes/cuisine/${cuisineHub}`}
                  className="font-ui text-eyebrow uppercase text-paper/50 hover:text-paper/80 transition-colors duration-300"
                >
                  {recipe.cuisine}
                </Link>
              ) : (
                <span className="font-ui text-eyebrow uppercase text-paper/50">
                  {recipe.cuisine}
                </span>
              )}
              <span className="text-paper/30">·</span>
              <span className="font-ui text-eyebrow uppercase text-paper/50">
                {formatDuration(recipe.totalTime)}
              </span>
              <span className="text-paper/30">·</span>
              <span className="font-ui text-eyebrow uppercase text-paper/50">
                Serves {recipe.recipeYield.replace(" servings", "")}
              </span>
            </div>
            <h1 className="font-display text-display-1 text-paper leading-tight max-w-3xl">
              {recipe.title}
            </h1>
            <p className="font-display italic text-xl text-paper/70 mt-4 max-w-2xl">
              {recipe.dek}
            </p>
          </Container>
        </div>
      </section>

      {/* Body */}
      <article className="py-16 md:py-24">
        <Container>
          <ArticleAffiliateNotice body={recipe.body.raw} />
          <ProseLayout>
            <MDXContent code={recipe.body.code} />
          </ProseLayout>

          <ShopPantry ingredients={shopIngredients} />

          <GuideCallout guides={guideLinks} />

          {pdfCookbook ? (
            <div className="max-w-prose mx-auto mt-16 pt-10 border-t border-hairline">
              <p className="font-display italic text-display-3 text-ink/70 mb-6 leading-tight">{pdfCookbook.title}</p>
              <CookbookLink
                href={`/books/${pdfCookbook.id}`}
                className="font-body text-base text-ink underline underline-offset-4 hover:text-vermillion"
              >
                View the PDF cookbook and free preview
              </CookbookLink>
            </div>
          ) : FEATURED_RECIPE_OFFERS.has(recipe.slug) ? <div className="mt-12"><BookBuyingPanel bookId={matchedBook.id} recipeContext /></div> : (
            <div className="max-w-prose mx-auto mt-16 pt-10 border-t border-hairline">
              <p className="font-display italic text-display-3 text-ink/70 mb-6 leading-tight">Explore {matchedBook.cuisine} cooking in {matchedBook.title}.</p>
              <AmazonCTA href={matchedBook.amazon} label={`View ${matchedBook.title} on Amazon`} placement="recipe-footer" />
              <p className="font-body text-sm text-ink/65 mt-3">Thirty recipes and six master sauces. Paperback and Kindle editions.</p>
            </div>
          )}

          <p className="max-w-prose mx-auto mt-8 font-body text-base text-ink/70">Looking for a cookbook? <Link className="underline underline-offset-4 hover:text-vermillion" href="/books/compare">Compare the cuisines, formats and free previews.</Link></p>

          {/* Related recipes */}
          {recipe.relatedSlugs && recipe.relatedSlugs.length > 0 && (
            <div className="max-w-prose mx-auto mt-12 pt-10 border-t border-hairline">
              <p className="font-ui text-eyebrow uppercase text-ink/40 mb-4">
                More free recipes
              </p>
              <ul className="flex flex-wrap gap-4">
                {recipe.relatedSlugs.map((s) => {
                  const related = allFreeRecipes.find((r) => r.slug === s);
                  if (!related) return null;
                  return (
                    <li key={s}>
                      <Link
                        href={`/recipes/${s}`}
                        className="font-ui text-eyebrow uppercase text-ink border border-hairline px-4 py-2 hover:border-vermillion hover:text-vermillion transition-colors duration-300"
                      >
                        {related.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </Container>
      </article>

      <EmailCaptureCTA
        heading="Get the Flavor Pairing Matrix free."
        body="The Italian × Japanese ingredient chart behind every recipe in the book. Printable, one page."
        cta="Get the free chart →"
        inlineForm
      />
    </>
  );
}
