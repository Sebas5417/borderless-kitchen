import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AmazonCTA } from "@/components/cta/AmazonCTA";
import { Container } from "@/components/layout/Container";
import { AMAZON_TAG } from "@/lib/affiliateProducts";
import { breadcrumbJson } from "@/lib/breadcrumbSchema";
import {
  COLORING_SAMPLER_PATH,
  COLORING_ASSET_PATH,
  coloringBookPath,
  orderableColoringBooks,
} from "@/lib/coloringBooks";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return orderableColoringBooks.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const book = orderableColoringBooks.find((item) => item.slug === slug);
  if (!book) notFound();

  const path = coloringBookPath(book.slug);
  const image = COLORING_ASSET_PATH + "/" + book.slug + "-cover.webp";
  const title = book.name + " | Adult Coloring Book";
  return {
    title,
    description: book.searchDescription,
    alternates: { canonical: path },
    openGraph: {
      title,
      description: book.searchDescription,
      url: path,
      type: "website",
      images: [{ url: image, width: 612, height: 792, alt: book.name + " paperback cover" }],
    },
    twitter: { card: "summary_large_image", title, description: book.searchDescription, images: [image] },
  };
}

export default async function ColoringBookPage({ params }: Props) {
  const { slug } = await params;
  const book = orderableColoringBooks.find((item) => item.slug === slug);
  if (!book) notFound();

  const path = coloringBookPath(book.slug);
  const cover = COLORING_ASSET_PATH + "/" + book.slug + "-cover.webp";
  const artwork = COLORING_ASSET_PATH + "/" + book.sampleFile;
  const amazonUrl = "https://www.amazon.com/dp/" + book.amazonAsin + "?tag=" + AMAZON_TAG;
  const related = orderableColoringBooks.find((item) => item.slug !== book.slug);
  const breadcrumb = [
    { name: "Printables", path: "/printables" },
    { name: "Coloring Books", path: COLORING_SAMPLER_PATH },
    { name: book.name, path },
  ];

  return (
    <div className="bg-[#fffaf0] text-[#143740]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJson(breadcrumb) }} />
      <Container>
        <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 py-5 font-ui text-sm">
          <Link href="/printables" className="underline underline-offset-4">Printables</Link>
          <span aria-hidden="true">/</span>
          <Link href={COLORING_SAMPLER_PATH} className="underline underline-offset-4">Coloring Books</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{book.name}</span>
        </nav>
        <section aria-labelledby="book-title" className="grid items-center gap-8 pb-12 pt-3 md:grid-cols-[1fr_0.8fr] md:gap-14 md:pb-16">
          <header>
            <p className="font-ui text-sm font-semibold text-[#42665f]">Adult coloring book · Paperback</p>
            <h1 id="book-title" className="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.04] tracking-tight">
              {book.name}
            </h1>
            <p className="mt-5 max-w-xl font-body text-lg leading-relaxed text-[#355453]">{book.searchDescription}</p>
            <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 font-ui text-sm text-[#355453]">
              <li>50 illustrations</li>
              <li>8.5 × 11 inches</li>
              <li>Single-sided designs</li>
            </ul>
            <div className="mt-7">
              <AmazonCTA
                href={amazonUrl}
                label="View paperback on Amazon"
                placement="coloring-book-detail-hero"
                className="min-h-12 rounded-md bg-[#16443f] px-4 py-2 font-semibold !text-[#fffaf1] hover:bg-[#205952]"
              />
            </div>
            <a href="#inside" className="mt-4 inline-flex min-h-11 items-center font-ui font-semibold underline underline-offset-4">
              See an inside page <span aria-hidden="true" className="ml-2">&darr;</span>
            </a>
          </header>
          <div className={"flex justify-center rounded-2xl px-8 py-7 " + book.coverBackground}>
            <Image
              src={cover}
              alt={book.name + " paperback cover"}
              width={612}
              height={792}
              priority
              sizes="(min-width: 768px) 300px, 70vw"
              className="h-auto w-full max-w-[18rem] rounded-sm shadow-[6px_9px_20px_#14374033]"
            />
          </div>
        </section>
      </Container>
      <section id="inside" aria-labelledby="inside-title" className="scroll-mt-24 border-y border-[#e6decd] bg-[#f3f4eb] py-12 md:py-16">
        <Container className="grid items-center gap-7 md:grid-cols-[0.8fr_1fr] md:gap-12">
          <figure className="mx-auto w-full max-w-[23rem] rounded-xl border border-[#d8ded3] bg-white p-4">
            <Image src={artwork} width={510} height={660} sizes="(min-width: 768px) 365px, 88vw"
              alt={book.sampleAlt} className="h-auto w-full rounded-sm border border-[#e6decd]" />
            <figcaption className="mt-3 font-ui text-sm text-[#355453]">{book.sample} · actual interior art</figcaption>
          </figure>
          <div>
            <h2 id="inside-title" className="font-display text-display-2">{book.hook}</h2>
            <p className="mt-4 font-body text-lg leading-relaxed text-[#355453]">{book.description}</p>
            <p className="mt-4 font-body text-lg leading-relaxed text-[#355453]">
              Each design has a blank reverse, and the book includes a practice sheet for trying colors.
              For markers, slide a spare sheet under the page you are coloring.
            </p>
            <Link
              href={COLORING_SAMPLER_PATH + "#sample-" + book.slug}
              className="mt-5 inline-flex min-h-11 items-center font-ui font-semibold underline underline-offset-4"
            >
              Get the free printable sampler
            </Link>
            <p className="mt-3 font-ui text-sm text-[#4b615b]">
              The free PDF includes this design and two more. AI tools were used to create the illustrations.
            </p>
          </div>
        </Container>
      </section>
      {related && (
        <Container className="py-10">
          <Link href={coloringBookPath(related.slug)} className="font-ui font-semibold underline underline-offset-4">
            Explore {related.name} <span aria-hidden="true">&rarr;</span>
          </Link>
        </Container>
      )}
    </div>
  );
}
