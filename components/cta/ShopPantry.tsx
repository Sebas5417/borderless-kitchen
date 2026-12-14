import type { PantryEntry } from "contentlayer/generated";
import { pantryShopUrl } from "@/lib/pantryShopLink";

/** Show the notice before the article unless the author already included one. */
export function ArticleAffiliateNotice({ body }: { body: string }) {
  const firstTag = body.indexOf("tag=borderlesskitchen-20");
  if (firstTag < 0 || /as an amazon associate\b/i.test(body.slice(0, firstTag))) return null;
  return (
    <p className="max-w-prose mx-auto mb-6 font-ui text-sm leading-relaxed text-ink/75">
      As an Amazon Associate we earn from qualifying purchases. Amazon links in this article are affiliate links.
    </p>
  );
}

/**
 * "Shop the pantry": verified Amazon product links for the ingredients a page cooks
 * with (see lib/storyPantry.ts for how they are picked). The disclosure sits
 * immediately above the links.
 */
export function ShopPantry({ ingredients }: { ingredients: PantryEntry[] }) {
  const products = ingredients.flatMap((entry) => {
    const href = pantryShopUrl(entry.term);
    return href ? [{ entry, href }] : [];
  });
  if (products.length === 0) return null;
  return (
    <div className="max-w-prose mx-auto mt-16 pt-10 border-t border-hairline">
      <p className="font-ui text-eyebrow uppercase text-ink/50 mb-4">
        Shop the pantry
      </p>
      <p className="font-ui text-xs leading-relaxed text-ink/75 mb-4">
        As an Amazon Associate we earn from qualifying purchases. These are
        affiliate links &mdash; they cost you nothing extra.
      </p>
      <ul className="flex flex-wrap gap-3">
        {products.map(({ entry: e, href }) => (
          <li key={e.slug}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer sponsored"
              className="font-ui inline-flex items-center min-h-11 text-eyebrow uppercase text-ink border border-hairline px-4 py-2 hover:border-vermillion hover:text-vermillion transition-colors duration-300"
            >
              {e.term.replace(/\s*\([^)]*\)/, "")} on Amazon
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
