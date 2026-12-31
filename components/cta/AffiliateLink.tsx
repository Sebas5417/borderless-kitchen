"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  merchant: "amazon" | "bokksu";
  placement: "article-body" | "pantry-card";
};

type WindowWithGtag = Window & {
  gtag?: (
    command: "event",
    action: "affiliate_click",
    parameters: Record<string, string>,
  ) => void;
};

export function AffiliateLink({
  merchant,
  placement,
  onClick,
  onAuxClick,
  ...anchor
}: Props) {
  function recordClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented) return;
    const parameters: Record<string, string> = {
      affiliate_network: merchant,
      page_path: window.location.pathname,
      source_placement: placement,
    };
    const { hostname, pathname, href, textContent } = event.currentTarget;
    if (merchant === "amazon" && /^(?:www\.)?amazon\.com$/i.test(hostname)) {
      const asin = pathname.match(/\/(?:dp|gp\/product)\/([a-z0-9]{10})(?:\/|$)/i)?.[1];
      // Retain the dimensions from both trackers on the single component event.
      if (asin) {
        parameters.affiliate_product_asin = asin.toUpperCase();
        parameters.asin = asin.toUpperCase();
      }
      const query = new URL(href).searchParams.get("k");
      if (query) parameters.query = query;
      parameters.link_type = asin ? "product" : "search";
      parameters.link_text = (textContent ?? "").trim().slice(0, 100);
    }
    (window as WindowWithGtag).gtag?.("event", "affiliate_click", parameters);
  }

  return (
    <a
      {...anchor}
      data-affiliate-tracker="component"
      onClick={(event) => {
        onClick?.(event);
        recordClick(event);
      }}
      onAuxClick={(event) => {
        onAuxClick?.(event);
        if (event.button === 1) recordClick(event);
      }}
    />
  );
}
