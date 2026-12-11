"use client";

import { useEffect } from "react";
import { track, type EventName } from "@/lib/analytics";

/** Fires a page-view style event once when mounted. */
export default function ViewTracker({ event }: { event: EventName }) {
  useEffect(() => {
    // gtag may load slightly after mount; retry briefly.
    let tries = 0;
    const t = setInterval(() => {
      if (typeof window.gtag === "function" || ++tries > 10) {
        track(event);
        clearInterval(t);
      }
    }, 500);
    return () => clearInterval(t);
  }, [event]);
  return null;
}
