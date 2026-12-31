"use client";

import Image from "next/image";
import Link from "next/link";

const recipes = [
  { slug: "japanese-curry-katsu-sandwich", title: "Japanese curry katsu sandwich" },
  { slug: "japanese-karaage-fried-chicken-recipe", title: "Crispy Japanese karaage" },
  { slug: "japanese-onigiri-recipe", title: "Tuna-mayo onigiri" },
  { slug: "gochujang-salmon-rice-bowl", title: "Gochujang salmon rice bowl" },
];

const samplerHref = "/free/seoul-meets-mexico-city";

function trackFeaturedLink(href: string, type: "recipe" | "sampler") {
  const analytics = window as Window & {
    gtag?: (command: string, action: string, params: Record<string, string>) => void;
  };
  analytics.gtag?.("event", "featured_kitchen_link_click", {
    page_path: window.location.pathname,
    link_url: new URL(href, window.location.origin).href,
    content_type: type,
  });
}

export function FeaturedWeeknightRecipes() {
  return (
    <section aria-labelledby="weeknight-recipes" className="my-10 border-y border-hairline py-7">
      <h2 id="weeknight-recipes" className="font-display text-3xl text-ink">
        Four recipes for your next meal
      </h2>
      <ul className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {recipes.map(({ slug, title }) => {
          const href = `/recipes/${slug}`;

          return (
            <li key={slug}>
              <Link
                href={href}
                onClick={() => trackFeaturedLink(href, "recipe")}
                className="group block h-full overflow-hidden rounded border border-hairline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermillion"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-ink/5">
                  <Image
                    src={`/images/free-recipes/${slug}.webp`}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="p-3 font-display text-lg leading-snug text-ink group-hover:text-vermillion">
                  {title}
                </h3>
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-5 font-body text-ink/75">
        <Link
          href={samplerHref}
          onClick={() => trackFeaturedLink(samplerHref, "sampler")}
          className="underline underline-offset-4 hover:text-vermillion"
        >
          Get three more recipes in the free Seoul Meets Mexico City sampler
        </Link>
      </p>
    </section>
  );
}
