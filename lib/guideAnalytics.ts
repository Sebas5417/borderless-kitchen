const guidePaths = new Set([
  "/journal/best-japanese-rice-cooker-for-home-cooks",
  "/journal/best-wok-for-home-cooking-buying-guide",
  "/journal/best-korean-bbq-grill-pan-for-home",
  "/journal/best-mexican-cookbooks-for-home-cooks",
  "/journal/best-ramen-bowls-and-japanese-serving-equipment",
]);

// Public collection settings. Umami administration stays on the analytics host.
const collector = "https://hermes-node.tail67a268.ts.net:8443/api/send";
const website = "b20ee87d-964f-4977-998f-635a29965751";
const siteHosts = new Set(["borderlesskitchenseries.com", "www.borderlesskitchenseries.com"]);

export function trackGuideVisit(
  name?: "affiliate_click" | "amazon_book_click",
  data?: Record<string, string>,
  referrer = document.referrer,
) {
  const { hostname, pathname } = window.location;
  if (!siteHosts.has(hostname) || !guidePaths.has(pathname) || navigator.doNotTrack === "1") return;

  // Drop query strings and fragments from the referrer before sending it.
  const source = /^https?:\/\//i.test(referrer) ? new URL(referrer) : null;
  void fetch(collector, {
    method: "POST",
    credentials: "omit",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      type: "event",
      payload: {
        website, hostname, url: pathname, title: document.title,
        referrer: source ? source.origin + source.pathname : "",
        name, data,
      },
    }),
  }).catch(() => {});
}
