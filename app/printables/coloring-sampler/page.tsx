import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AmazonCTA } from "@/components/cta/AmazonCTA";
import { Container } from "@/components/layout/Container";
import { AMAZON_TAG } from "@/lib/affiliateProducts";
import { breadcrumbJson } from "@/lib/breadcrumbSchema";
import {
  COLORING_ASSET_PATH as downloadRoot,
  COLORING_SAMPLER_PATH as route,
  coloringBookPath,
  coloringBooks as books,
} from "@/lib/coloringBooks";
import { SamplerDownload } from "../little-harbor/SamplerDownload";

const title = "Adult Coloring Books & 3 Free Printable Pages";
const description =
  "Look inside Borderless Kitchen Press coloring books, print three free sample pages, or shop the Cozy Winter and Cozy Kitchens paperbacks.";
const hero = {
  url: downloadRoot + "/coloring-books-hero.jpg",
  width: 1200,
  height: 760,
  alt: "Cozy Winter and Cozy Kitchens paperback covers beside a black-and-white mandala page.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, url: route, type: "website", images: [hero] },
  twitter: { card: "summary_large_image", title, description, images: [hero.url] },
};

const books = [
  {
    slug: "cozy-winter",
    name: "Cozy Winter & Christmas Nights",
    hook: "A snow day on paper",
    description: "Color a cabin after snowfall, two mugs by the window, and a quiet village at night. Try icy blues outside and warm colors in the windows.",
    sample: "Cabin Under Snow",
    sampleFile: "cabin-under-snow.png",
    sampleAlt: "An uncolored cabin and evergreen trees stand in snow under a round moon.",
    amazonAsin: "B0HWWLLHNP",
    buyLabel: "Buy Cozy Winter paperback",
    coverBackground: "bg-[#dce9ed]",
  },
  {
    slug: "cozy-kitchens",
    name: "Cozy Kitchens & Culinary Corners",
    hook: "Put the kettle on",
    description: "Color a first cup by the window, a golden pie cooling on the counter, and a shelf full of spices. Start with your favorite kitchen colors.",
    sample: "Citrus and a Kettle",
    sampleFile: "citrus-and-a-kettle.png",
    sampleAlt: "An uncolored kettle, cup, and sliced citrus sit on a tiled kitchen counter.",
    amazonAsin: "B0HWGJW86G",
    buyLabel: "Buy Cozy Kitchens paperback",
    coverBackground: "bg-[#f0ded0]",
  },
  {
    slug: "mindful-mandalas",
    name: "Mindful Mandalas",
    hook: "Give each ring a different color",
    description: "Work outward from the center through petals, stars, rings, and geometric borders. Use one repeating palette or change colors with every ring.",
    sample: "Design Fifteen",
    sampleFile: "design-fifteen.png",
    sampleAlt: "An uncolored mandala with a star at the center and rings of petals and pointed shapes.",
    amazonAsin: "B0HWZFGR75",
    buyLabel: "Buy Mindful Mandalas paperback",
    coverBackground: "bg-[#ebe1f0]",
  },
];

export default function ColoringSamplerPage() {
  return (
    <div className="bg-[#fffaf0] text-[#143740]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJson([
        { name: "Printables", path: "/printables" },
        { name: "Coloring Books", path: route },
      ]) }} />
      <section className="border-b border-[#e6decd] bg-[#fff6e6] py-10 md:py-16">
        <Container className="grid items-center gap-8 lg:grid-cols-[0.83fr_1fr] lg:gap-14">
          <header>
            <p className="font-ui text-eyebrow font-semibold uppercase text-[#42665f]">
              Borderless Kitchen Press
            </p>
            <h1 className="mt-4 max-w-[11ch] font-display text-[clamp(2.85rem,6vw,5.15rem)] leading-[1.02] tracking-tight">
              Coloring books for cozy evenings
            </h1>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#355453]">
              Pick a snowy evening, a cozy kitchen, or a page of patterns. See what&rsquo;s inside each
              book, or start with three free coloring pages you can print at home.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-4">
              <SamplerDownload
                href={downloadRoot + "/three-coloring-pages-us-letter.pdf"}
                paperSize="us_letter"
                eventName="coloring_sampler_download"
              >
                Download three free pages
              </SamplerDownload>
              <a
                href="#paperbacks"
                className="inline-flex min-h-12 items-center font-ui font-semibold underline underline-offset-4 hover:text-[#8c462d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                Shop the paperbacks <span aria-hidden="true" className="ml-2">&darr;</span>
              </a>
            </div>
            <p className="mt-4 font-ui text-sm text-[#4b615b]">US Letter PDF · No sign-up required</p>
            <div className="mt-5 border-t border-[#e6decd] pt-5 font-ui">
              <p className="font-display text-xl">Prefer to color on screen?</p>
              <div className="mt-3 flex flex-wrap gap-4 font-semibold text-[#28514c]">
                <a className="underline underline-offset-4" href="https://sebastian-dri-books.vercel.app/coloring-books/free-coloring-pages/?utm_source=borderless_kitchen&utm_medium=referral&utm_campaign=tea_break&utm_content=coloring_sampler#cabin">Color 12 free pages</a>
                <a className="underline underline-offset-4" href="https://sebastian-dri-books.vercel.app/coloring-books/?utm_source=borderless_kitchen&utm_medium=referral&utm_campaign=tea_break&utm_content=coloring_sampler_catalog">Preview all 10 coloring books</a>
              </div>
            </div>
          </header>
          <Image
            src={hero.url}
            width={hero.width}
            height={hero.height}
            priority
            sizes="(min-width: 1280px) 650px, (min-width: 1024px) 54vw, 100vw"
            alt={hero.alt}
            className="h-auto w-full rounded-2xl"
          />
        </Container>
      </section>

      <section id="paperbacks" aria-labelledby="paperback-heading" className="scroll-mt-24 py-12 md:py-16">
        <Container>
          <h2 id="paperback-heading" className="font-display text-display-2">Choose your paperback</h2>
          <p className="mt-3 max-w-prose font-body text-lg leading-relaxed text-[#355453]">
            Each book has 50 black-and-white designs in an 8.5 &times; 11-inch paperback, with blank
            backs and a practice page for testing your palette.
          </p>
          <p className="mt-4 font-ui text-xs text-[#4b615b]">
            As an Amazon Associate we earn from qualifying purchases.
          </p>
          <ul className="mt-7 grid gap-5 md:grid-cols-3">
            {books.map((book) => (
              <li
                key={book.slug}
                id={`${book.slug}-paperback`}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-xl border border-[#e6decd] bg-[#fffcf7]"
              >
                <div className={`flex justify-center px-7 py-5 ${book.coverBackground}`}>
                  <Image
                    src={`${downloadRoot}/${book.slug}-cover.webp`}
                    width={612}
                    height={792}
                    sizes="(min-width: 768px) 185px, 230px"
                    alt={`${book.name} paperback cover`}
                    className="h-48 w-auto rounded-sm shadow-[4px_7px_18px_#14374033] lg:h-[14.5rem]"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5 lg:p-6">
                  <h3 className="font-display text-2xl font-medium leading-snug lg:text-[1.8rem]">
                    {book.amazonAsin ? (
                      <Link href={coloringBookPath(book.slug)} className="underline-offset-4 hover:underline">
                        {book.name}
                      </Link>
                    ) : book.name}
                  </h3>
                  <p className="mt-3 font-ui text-sm font-semibold text-[#42665f]">{book.hook}</p>
                  <p className="mb-5 mt-2 flex-1 font-body leading-relaxed text-[#355453]">{book.description}</p>
                  <div className="flex flex-col items-start gap-3">
                    {book.amazonAsin ? (
                      <AmazonCTA
                        href={`https://www.amazon.com/dp/${book.amazonAsin}?tag=${AMAZON_TAG}`}
                        label={book.buyLabel}
                        hideDisclosure
                        placement="coloring-sampler-paperback"
                        className="min-h-11 rounded-md bg-[#16443f] px-3 py-2 font-semibold !text-[#fffaf1] hover:bg-[#205952] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                      />
                    ) : (
                      <p className="flex min-h-11 items-center font-ui text-sm text-[#4b615b]">
                        Paperback not yet available
                      </p>
                    )}
                    <a
                      href={`#sample-${book.slug}`}
                      aria-label={`Look inside ${book.name}`}
                      className="inline-flex min-h-10 items-center font-ui text-sm font-semibold underline underline-offset-4 hover:text-[#8c462d] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
                    >
                      Look inside <span className="ml-2" aria-hidden="true">&darr;</span>
                    </a>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="sample-heading" className="border-y border-[#e6decd] bg-[#f3f4eb] py-12 md:py-16">
        <Container>
          <h2 id="sample-heading" className="font-display text-display-2">Look inside the books</h2>
          <p className="mt-3 max-w-prose font-body text-lg leading-relaxed text-[#355453]">
            These three pages are in the free PDF. Print on US Letter at Actual Size or 100%.
          </p>
          <div className="mt-7 grid gap-6 md:grid-cols-3">
            {books.map((book) => (
              <figure
                id={`sample-${book.slug}`}
                key={book.slug}
                className="scroll-mt-24 rounded-xl border border-[#d8ded3] bg-[#fffcf7] p-4 sm:p-5"
              >
                <Image
                  src={`${downloadRoot}/${book.sampleFile}`}
                  width={510}
                  height={660}
                  sizes="(min-width: 1280px) 350px, (min-width: 768px) 31vw, 100vw"
                  alt={book.sampleAlt}
                  className="h-auto w-full rounded-sm border border-[#e6decd]"
                />
                <figcaption className="mt-4">
                  <span className="block font-display text-xl font-medium">{book.sample}</span>
                  <span className="mt-1 block font-ui text-sm text-[#4b615b]">{book.name}</span>
                  {book.amazonAsin && (
                    <Link href={coloringBookPath(book.slug)}
                      className="mt-2 inline-flex min-h-10 items-center font-ui text-sm font-semibold underline underline-offset-4">
                      See book details <span aria-hidden="true" className="ml-2">&rarr;</span>
                    </Link>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 font-ui text-sm text-[#4b615b]">
            For personal use. AI tools were used to create the illustrations.
          </p>
        </Container>
      </section>
    </div>
  );
}
