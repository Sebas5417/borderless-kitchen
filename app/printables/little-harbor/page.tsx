import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SamplerDownload } from "./SamplerDownload";

const title = "Three free Little Harbor coloring pages";
const description =
  "Download three original waterfront coloring pages in US Letter or A4. Print the fruit dock, umbrella mender, and ferry lanterns at home.";
const route = "/printables/little-harbor";
const downloadRoot = "/downloads/little-harbor";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: route },
  openGraph: { title, description, url: route, type: "website" },
  twitter: { card: "summary", title, description },
};

const illustrations = [
  {
    file: "2026-12-08_first-boat-at-the-fruit-dock-v1.svg",
    alt: "A skiff tied below a fruit stand.",
    title: "First Boat at the Fruit Dock",
  },
  {
    file: "2026-12-08_the-umbrella-mender-v1.svg",
    alt: "An open umbrella above a workbench with repair tools.",
    title: "The Umbrella Mender",
  },
  {
    file: "2026-12-08_lanterns-for-the-ferry-v1.svg",
    alt: "Three hanging lanterns beside a ferry booth.",
    title: "Lanterns for the Ferry",
  },
];

export default function LittleHarborSamplerPage() {
  return (
    <section className="bg-[#fff8e7] py-12 text-[#143740] md:py-20">
      <Container>
        <header className="max-w-2xl">
          <p className="mb-3 font-ui font-semibold">Market Day in Little Harbor</p>
          <h1 className="max-w-xl font-display text-4xl leading-tight md:text-6xl">
            Try three free coloring pages
          </h1>
          <p className="mt-5 max-w-xl font-body text-lg">
            Color a boat at the fruit dock, an umbrella at the workbench, and three
            lanterns by the ferry. Both PDFs have the same three black-and-white pages.
          </p>
          <div className="my-6 grid gap-3 sm:flex sm:flex-wrap">
            <SamplerDownload
              href={downloadRoot + "/2026-12-08_harbor-sampler-us-letter-v1.pdf"}
              paperSize="us_letter"
            >
              Download US Letter PDF
            </SamplerDownload>
            <SamplerDownload
              href={downloadRoot + "/2026-12-08_harbor-sampler-a4-v1.pdf"}
              paperSize="a4"
            >
              Download A4 PDF
            </SamplerDownload>
          </div>
          <p className="max-w-xl font-body text-base">
            Choose your paper size and print at Actual Size or 100%. If you use
            markers, slide a spare sheet under your page.
          </p>
        </header>

        <section aria-label="Pages in the sample" className="mt-10 grid gap-6 md:grid-cols-3">
          {illustrations.map(({ file, alt, title: scene }) => (
            <figure key={file}>
              {/* The existing vector art keeps its print proportions. */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={downloadRoot + "/" + file}
                width={850}
                height={1100}
                alt={alt}
                className="block h-auto w-full rounded-md border border-[#8ba59d] bg-white"
              />
              <figcaption className="mt-2 font-ui font-semibold">{scene}</figcaption>
            </figure>
          ))}
        </section>

        <p className="mt-9 font-body text-base">
          For personal use. AI tools were used to create the illustrations.
        </p>
      </Container>
    </section>
  );
}
