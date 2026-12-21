"use client";
import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

export default function ZipOutcome({
  outcome,
}: {
  outcome: "utility" | "unmatched" | "uncovered" | "unknown_zip";
}) {
  const sent = useRef(false);
  useEffect(() => {
    if (sent.current) return;
    if (outcome === "utility") {
      const url = new URL(location.href);
      if (url.searchParams.get("via") !== "zip-match") return;
      url.searchParams.delete("via");
      window.history.replaceState(window.history.state, "", url.toString());
      trackEvent("zip_lookup_completed", {
        result_count: 1,
        route: "redirect",
      });
    } else {
      trackEvent("zip_lookup_no_match", { reason: outcome });
    }
    sent.current = true;
  }, [outcome]);
  return null;
}
