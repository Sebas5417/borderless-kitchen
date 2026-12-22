import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { BirriaCheckoutLink } from "@/components/cta/BirriaCampaignLinks";
import { PdfOfferLink } from "@/components/cta/PdfOfferLink";
import { PDF_COOKBOOKS, cookbookUrl } from "@/lib/pdfCookbooks";
import { PDF_DETAILS } from "@/lib/pdfCookbookDetails";
import { breadcrumbJson } from "@/lib/breadcrumbSchema";

const SITE = "https://borderlesskitchenseries.com";
export async function pdfBookMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = PDF_COOKBOOKS.find(b => b.id === slug);
  if (!book) return {};
  const title = `${book.title} | PDF`;
  return { title: { absolute: title }, description: `${book.summary} See the contents and a free preview before choosing your download.`, alternates: { canonical: `/books/${book.id}` }, openGraph: { title, description: book.summary, url: `/books/${book.id}`, type: "website", images: [{ url: book.cover, alt: `${book.title} cover` }] }, twitter: { card: "summary_large_image", title, description: book.summary, images: [book.cover] } };
}
export default async function PdfBookPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = PDF_COOKBOOKS.find(b => b.id === slug);
  if (!book) notFound();
  const sampleTip = book.id === "the-japanese-pantry" ? "a mushroom glaze and cucumber salad"
    : book.id === "korean-mexican-fusion" ? "a crisp kimchi quesadilla" : null;
  const CheckoutLink = book.id === "korean-mexican-fusion" ? BirriaCheckoutLink : PdfOfferLink;
  const detail = PDF_DETAILS[book.id];
  const schema = { "@context": "https://schema.org", "@type": ["Book", "Product"], "@id": `${SITE}/books/${book.id}#book`, name: book.title, description: book.summary, image: `${SITE}${book.cover}`, url: `${SITE}/books/${book.id}`, sku: book.id, author: { "@type": "Person", name: "Sebastian Dri", url: `${SITE}/about` }, bookFormat: "https://schema.org/EBook", numberOfPages: book.pages, inLanguage: "en", offers: { "@type": "Offer", url: book.href, priceCurrency: "USD", price: book.price.slice(1), seller: { "@type": "Person", name: "Sebastian Dri" } } };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\u003c") }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbJson([{ name: "Books", path: "/books" }, { name: book.title, path: `/books/${book.id}` }]) }} />
    <section className="py-12 md:py-20"><Container>
      <nav aria-label="Breadcrumb" className="font-body text-sm mb-8"><Link className="underline underline-offset-4" href="/books">All cookbooks</Link><span aria-hidden="true"> / </span><span>PDF cooking guide</span></nav>
      <div className={sampleTip ? "grid gap-4 md:gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start" : "grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-start"}>
        <Image src={book.cover} alt={`${book.title} cover`} width={512} height={768} priority sizes={sampleTip ? "(min-width: 768px) 30vw, 112px" : "(min-width: 768px) 30vw, 70vw"} className={sampleTip ? "w-full max-w-[112px] md:max-w-sm h-auto shadow-md" : "w-full max-w-sm h-auto shadow-md"} />
        <div><p className="font-ui text-eyebrow uppercase text-vermillion mb-4">PDF cookbook by Sebastian Dri</p>
          <h1 className="font-display text-display-2">{book.title}</h1>
          <p className="font-body text-lg mt-5 text-ink/80">{book.summary}</p>
          <p className="font-ui mt-5">{book.price} USD · {book.pages} pages · English · Digital PDF</p>
          <p className="font-body text-sm mt-3 text-ink/70">{sampleTip ? "No Gumroad account needed. Your email receipt includes the PDF download link. No print copy. Any tax is shown at checkout." : "This is a digital download. No printed book is shipped. Confirm the current price and any applicable tax at checkout on Gumroad."}</p>
          <CheckoutLink href={cookbookUrl(book.href, "product-page", book.id)} productId={book.id} placement="product-page-primary" target="_blank" rel="noopener noreferrer" className="inline-block mt-6 px-6 py-4 bg-ink text-paper font-ui hover:bg-vermillion">{sampleTip ? `Buy the full PDF on Gumroad · ${book.price}` : "Get the PDF on Gumroad"}</CheckoutLink>
          <PdfOfferLink href={book.preview} productId={book.id} placement="product-page" preview target="_blank" rel="noopener noreferrer" className="block mt-5 underline underline-offset-4 font-body">{sampleTip ? `Free PDF preview with tips for ${sampleTip}` : "Read the free cover and contents preview"}</PdfOfferLink>
          {(book.id === "the-japanese-pantry" || book.id === "korean-mexican-fusion") && (
            <details className="mt-6 rounded-lg border border-hairline bg-paper px-5 py-4 font-body">
              <summary className="cursor-pointer font-display text-xl">
                {book.id === "the-japanese-pantry"
                  ? "Try it tonight · Mirin or rice vinegar?"
                  : "Try it tonight · A crisp kimchi quesadilla"}
              </summary>
              {book.id === "the-japanese-pantry" ? (
                <div className="mt-3 space-y-3">
                  <p>Making a glaze for mushrooms? Mirin adds sweetness as the sauce reduces. For a bright cucumber salad, reach for unseasoned rice vinegar. Swapping one for the other changes the balance of the whole dish.</p>
                  <p>Before you buy another bottle, check whether the recipe needs sweetness or acidity. The guide covers both bottles and 23 more pantry ingredients.</p>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  <p>Drain and chop a forkful of kimchi. Put a thin layer of shredded cheese on half a tortilla, scatter the kimchi over it and top with a little more cheese. Fold and toast in a dry skillet over medium heat until both sides are crisp and the cheese melts.</p>
                  <p>Draining keeps the tortilla crisp. The tang cuts through the cheese. The full cookbook pairs its kimchi quesadilla with doenjang crema.</p>
                </div>
              )}
              <p className="mt-3 text-sm text-ink/70">A free kitchen tip written for this page. {sampleTip ? "The free preview includes a separate illustrated cooking tip." : "The preview above shows the book’s cover and contents."}</p>
            </details>
          )}
        </div>
      </div>
    </Container></section>
    <section className="py-12 border-t border-hairline"><Container><div className="grid gap-10 md:grid-cols-2">
      <div><h2 className="font-display text-3xl">{detail.focus}</h2><p className="font-body text-lg mt-5 text-ink/80">{detail.audience}</p>
        <h3 className="font-display text-2xl mt-8">Inside the guide</h3><ul className="list-disc pl-6 font-body text-lg space-y-3 mt-4">{detail.inside.map(item => <li key={item}>{item}</li>)}</ul>
        <h3 className="font-display text-2xl mt-8">A few topics from the contents</h3><ul className="list-disc pl-6 font-body text-lg space-y-2 mt-4">{detail.examples.map(item => <li key={item}>{item}</li>)}</ul>
      </div><figure><Image src={book.contentsImage} alt={`Contents-page preview from ${book.title}`} width={640} height={830} sizes="(min-width: 768px) 45vw, 90vw" className="w-full max-w-lg h-auto border border-hairline" /><figcaption className="font-body text-sm text-ink/70 mt-3">An actual contents page from this PDF. Open the free preview to inspect it at full size.</figcaption></figure>
    </div></Container></section>
    <section className="py-12 border-t border-hairline"><Container><div className="max-w-prose font-body text-lg space-y-6">
      {sampleTip && (
        <div className="rounded-lg border border-hairline bg-paper px-5 py-5">
          <h2 className="font-display text-2xl">{book.id === "the-japanese-pantry" ? "Choose the right bottle for dinner" : "Plan your next taco night"}</h2>
          <p className="mt-3">{book.id === "the-japanese-pantry"
            ? "Look up uses and swaps for 21 Japanese ingredients, plus 4 Korean bonus entries."
            : "Try kimchi slaw on tacos or pair a crisp quesadilla with doenjang crema. Get all 20 recipes in one PDF."}</p>
          <p className="mt-3 text-sm">{book.pages} pages in English · Download from your email receipt</p>
          <CheckoutLink href={cookbookUrl(book.href, "after-contents", book.id)} productId={book.id} placement="product-page-after-contents" target="_blank" rel="noopener noreferrer" className="inline-block mt-4 px-6 py-4 bg-ink text-paper font-ui hover:bg-vermillion">Buy the full PDF on Gumroad · {book.price}</CheckoutLink>
        </div>
      )}
      <h2 className="font-display text-3xl">Before you choose</h2>
      <div><h3 className="font-display text-2xl">Is this the complete book preview?</h3><p className="mt-3">The free sample contains the cover and contents{sampleTip ? `, plus an illustrated page on making ${sampleTip}` : ""}. The complete {book.pages}-page PDF is sold separately on Gumroad.</p></div>
      <div><h3 className="font-display text-2xl">Is it the same as the printed series?</h3><p className="mt-3">This is a separate PDF guide. Tokyo Meets Tuscany and Seoul Meets Mexico City are different books available through Amazon in paperback and Kindle editions.</p></div>
      <div><h3 className="font-display text-2xl">Where do I complete the purchase?</h3><p className="mt-3">The purchase button opens the product listing on Gumroad. Review the price, delivery information and applicable terms there before paying.</p></div>
      <p><Link href={`/recipes/cuisine/${detail.recipes}`} className="underline underline-offset-4">Explore related free recipes</Link></p>
      <p><Link href="/books/compare" className="underline underline-offset-4">Compare all six cookbooks and guides</Link></p>
    </div></Container></section>
    <section className="py-12 border-t border-hairline"><Container><h2 className="font-display text-3xl mb-6">Other PDF guides</h2><ul className="grid gap-5 sm:grid-cols-3 font-body text-lg">{PDF_COOKBOOKS.filter(b => b.id !== book.id).map(b => <li key={b.id}><Link className="underline underline-offset-4" href={`/books/${b.id}`}>{b.title}</Link><p className="text-sm text-ink/70 mt-2">{b.pages} pages · {b.price} USD</p></li>)}</ul></Container></section>
  </>;
}
