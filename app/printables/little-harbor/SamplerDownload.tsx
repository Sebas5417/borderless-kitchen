"use client";

import type { ReactNode } from "react";

type PaperSize = "us_letter" | "a4";
type SamplerWindow = Window & {
  gtag?: (command: "event", name: string, params: { paper_size: PaperSize; page_path: string }) => void;
};

export function SamplerDownload({
  href,
  paperSize,
  children,
}: {
  href: string;
  paperSize: PaperSize;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      download
      onClick={() => {
        (window as SamplerWindow).gtag?.("event", "little_harbor_download", {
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
