import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { PdfOfferLink } from "@/components/cta/PdfOfferLink";

const sampler = "/smmc-sampler-v3.pdf";
const product = "smmc-illustrated-pdf";
const digitalEdition = "https://facelesschannel.gumroad.com/l/dqnqe?utm_source=borderlesskitchenseries&utm_medium=referral&utm_campaign=smmc_sampler_2026&utm_content=sampler_digital_edition";
const title = "Free Seoul Meets Mexico City Cookbook Sampler";
const description = "Get three Korean-Mexican recipes in a free 12-page PDF: kimchi elote bites, kimchi fried rice with chorizo, and sweet rice horchata pudding.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/free/seoul-meets-mexico-city" },
  openGraph: {
    title,
    description,
    url: "/free/seoul-meets-mexico-city",
    type: "website",
    images: [{ url: "/images/smmc-cover-current.png", alt: "Seoul Meets Mexico City cookbook cover" }],
  },
};

const recipes = [
  { title: "Kimchi elote bites", description: "Charred corn with crema and queso fresco, topped with kimchi and gochujang. Serve in cups or on tostada chips." },
  { title: "Kimchi fried rice with chorizo", description: "Day-old rice with Mexican chorizo, caramelized kimchi, gochujang and soy. Add a fried egg if you like." },
  { title: "Sweet rice horchata pudding", description: "Short-grain rice simmered with milk, cinnamon and condensed milk, then finished with toasted sesame." },
];

export default function SeoulSamplerPage() {
  return (
    <>
      <section className="bg-paper py-12 md:py-20">
        <Container className="grid items-center gap-9 md:grid-cols-[1.25fr_0.75fr]">
          <div>
            <h1 className="font-display text-display-1 text-ink">Three Korean–Mexican recipes to cook from the sampler</h1>
            <p className="mt-5 max-w-prose font-body text-lg text-ink/75">
              Start with kimchi elote, turn leftover rice into dinner, or finish with cinnamon rice pudding.
              The free 12-page PDF includes ingredients and full instructions for all three. No email required.
            </p>
            <PdfOfferLink
              href={sampler}
              productId={product}
              placement="seoul-sampler-download"
              data-campaign-step="sample"
              preview
              download
              className="mt-6 inline-block bg-ink px-5 py-3 font-ui text-sm text-paper hover:bg-vermillion"
            >
              Download the free sampler (PDF)
            </PdfOfferLink>
          </div>
          <Image
            src="/images/smmc-cover-current.png"
            alt="Seoul Meets Mexico City cookbook cover"
            width={602}
            height={785}
            sizes="(min-width: 768px) 300px, 220px"
            priority
            className="mx-auto h-auto w-full max-w-[220px] md:max-w-[300px]"
          />
        </Container>
      </section>

      <section aria-labelledby="sampler-recipes" className="border-t border-hairline py-10">
        <Container>
          <h2 id="sampler-recipes" className="font-display text-display-3 text-ink">What you’ll cook</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {recipes.map((recipe) => (
              <li key={recipe.title} className="border border-hairline p-5">
                <h3 className="font-display text-xl text-ink">{recipe.title}</h3>
                <p className="mt-2 font-body text-ink/75">{recipe.description}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="full-book" className="border-t border-hairline bg-paper py-10">
        <Container>
          <h2 id="full-book" className="font-display text-display-3 text-ink">Get the full cookbook</h2>
          <p className="mt-4 max-w-prose font-body text-lg text-ink/75">
            The illustrated Digital Reader Edition of <em>Seoul Meets Mexico City</em> is a downloadable PDF.
            If you prefer paperback or Kindle, see the book page for those formats.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4 font-body text-ink">
            <PdfOfferLink
              href={digitalEdition}
              productId={product}
              placement="seoul-sampler-digital-edition"
              data-campaign-step="book"
              className="underline underline-offset-4 hover:text-vermillion"
            >
              See the illustrated PDF on Gumroad
            </PdfOfferLink>
            <Link href="/seoul-meets-mexico-city" className="underline underline-offset-4 hover:text-vermillion">
              Explore paperback and Kindle options
            </Link>
          </div>
        </Container>
      </section>
    </>
  );
}
