"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, type ComponentProps, type ReactNode } from "react";
import { PdfOfferLink } from "./PdfOfferLink";

const recipes = ["noodle_method", "pressure_cooker_braise", "weekend_braise_for_four", "dried_chile_guide"];
const referral = "birria_ramen";

function bookHref(href: string, query: URLSearchParams) {
  const params = new URLSearchParams({ via: referral });
  const variant = query.get("utm_content") ?? "";
  const campaign = query.get("utm_campaign");
  const fromPinterest = query.get("utm_source")?.toLowerCase() === "pinterest";
  const medium = query.get("utm_medium")?.toLowerCase();
  if (fromPinterest && (medium === "organic" || medium === "organic_social")) {
    if (campaign === "recipe-queue-oct2026" && variant === "birria-ramen") {
      params.set("pin", "original");
    } else if (campaign === "birria_ramen_recipe" && recipes.includes(variant)) {
      params.set("pin", variant);
    }
  }
  return `${href}?${params}`;
}

function checkoutHref(href: string, query: URLSearchParams) {
  if (query.get("via") !== referral) return href;
  const url = new URL(href);
  const variant = query.get("pin") ?? "";
  if (variant === "original" || recipes.includes(variant)) {
    url.searchParams.set("utm_source", "pinterest");
    url.searchParams.set("utm_medium", "organic_social");
    url.searchParams.set("utm_campaign", `birria_recipe_${variant}`);
    url.searchParams.set("utm_content", variant);
  } else {
    url.searchParams.set("utm_campaign", "birria_recipe_referral");
    url.searchParams.set("utm_content", "recipe_to_cookbook");
  }
  return url.toString();
}

function WithQuery({ render }: { render: (query: URLSearchParams) => ReactNode }) {
  return render(useSearchParams());
}

export function BirriaBookLink(props: ComponentProps<typeof Link> & { href: string }) {
  const render = (query: URLSearchParams) => <Link {...props} href={bookHref(props.href, query)} />;
  return <Suspense fallback={render(new URLSearchParams())}><WithQuery render={render} /></Suspense>;
}

export function BirriaCheckoutLink(props: ComponentProps<typeof PdfOfferLink> & { href: string }) {
  const render = (query: URLSearchParams) => <PdfOfferLink {...props} href={checkoutHref(props.href, query)} />;
  return <Suspense fallback={<PdfOfferLink {...props} />}><WithQuery render={render} /></Suspense>;
}
