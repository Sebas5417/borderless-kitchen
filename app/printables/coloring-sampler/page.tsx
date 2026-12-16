import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SamplerDownload } from "../little-harbor/SamplerDownload";

const title = "Three Free Coloring Pages to Print";
const description =
  "Print a kettle and citrus scene, a cabin under snow, and a circular mandala. Three free coloring pages in one US Letter PDF.";
const route = "/printables/coloring-sampler";
const downloadRoot = "/downloads/coloring-sampler";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, url: route, type: "website" },
  twitter: { card: "summary", title, description },
};

const pages = [
  {
    file: "citrus-and-a-kettle.png",
    title: "Citrus and a Kettle",
    book: "Cozy Kitchens & Culinary Corners",
    alt: "Black-outline coloring page with a kettle, a cup, and sliced citrus on a tiled kitchen counter.",
  },
  {
    file: "cabin-under-snow.png",
    title: "Cabin Under Snow",
    book: "Cozy Winter & Christmas Nights",
    alt: "Black-outline coloring page with a cabin, evergreen trees, and snow beneath a round moon.",
  },
  {
    file: "design-fifteen.png",
    title: "Design Fifteen",
    book: "Mindful Mandalas",
    alt: "Black-outline mandala with a star center, rows of petals, rings, and pointed geometric shapes.",
  },
];

export default function ColoringSamplerPage() {
  return (
    <section className="bg-[#fff8e7] py-12 text-[#143740] md:py-20">
      <Container>
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl leading-tight md:text-6xl">{title}</h1>
          <p className="mt-5 font-body text-lg">
            Try a kettle and citrus scene, a cabin under snow, and a circular mandala.
          </p>
          <div className="mt-6">
            <SamplerDownload
              href={downloadRoot + "/three-coloring-pages-us-letter.pdf"}
              paperSize="us_letter"
              eventName="coloring_sampler_download"
            >
              Download the three-page PDF
            </SamplerDownload>
          </div>
          <p className="mt-4 font-body">
            Print on US Letter at Actual Size or 100%.
          </p>
        </header>
        <section aria-label="Coloring page previews" className="mt-10 grid gap-6 md:grid-cols-3">
          {pages.map(({ file, title: scene, book, alt }) => (
            <figure key={file}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={downloadRoot + "/" + file}
                width={510}
                height={660}
                alt={alt}
                className="block h-auto w-full rounded-md border border-[#8ba59d] bg-white"
              />
              <figcaption className="mt-2 font-ui">
                <span className="block font-semibold">{scene}</span>
                <span className="block text-sm">{book}</span>
              </figcaption>
            </figure>
          ))}
        </section>
        <p className="mt-9 font-body">
          For personal use. AI tools were used to create the illustrations.
        </p>
      </Container>
    </section>
  );
}
