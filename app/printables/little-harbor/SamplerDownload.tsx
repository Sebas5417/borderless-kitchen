"use client";

import type { ReactNode } from "react";

type DownloadEvent = "little_harbor_download" | "coloring_sampler_download";
type PaperSize = "us_letter" | "a4";
type SamplerWindow = Window & {
  gtag?: (command: "event", name: DownloadEvent, params: { paper_size: PaperSize; page_path: string }) => void;
};

export function SamplerDownload({
  href,
  paperSize,
  eventName = "little_harbor_download",
  children,
}: {
  href: string;
  paperSize: PaperSize;
  eventName?: DownloadEvent;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      download
      onClick={() => {
        (window as SamplerWindow).gtag?.("event", eventName, {
          paper_size: paperSize,
          page_path: window.location.pathname,
        });
      }}
      className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-[#143740] bg-[#d6e8df] px-4 py-2 font-ui font-semibold text-[#143740] hover:bg-[#f5c365] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
    >
      {children}
    </a>
  );
}
