"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { trackGuideVisit } from "@/lib/guideAnalytics";

export function GuidePageviews() {
  const path = usePathname();
  const previous = useRef<string | null>(null);
  useEffect(() => {
    if (!path || previous.current === path) return;
    const referrer = previous.current ? location.origin + previous.current : document.referrer;
    previous.current = path;
    trackGuideVisit(undefined, undefined, referrer);
  }, [path]);
  return null;
}
