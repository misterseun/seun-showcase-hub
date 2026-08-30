import { useEffect, useRef } from "react";

declare global {
  interface Window {
    Cal?: any;
  }
}

const CAL_LINK = "oluwaseun-lawal-cfqruu/15min";
const EMBED_SRC = "https://app.cal.com/embed/embed.js";

/**
 * Inline Cal.com scheduler. Loads the embed script once, then boots the
 * "15min" namespace into a container div. Re-initialises when the container
 * mounts (e.g. on route change) so the calendar renders each visit.
 */
export function CalEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    const boot = () => {
      if (cancelled || !containerRef.current) return;
      const Cal = window.Cal;
      if (!Cal) return;
      try {
        Cal("init", "15min", { origin: "https://app.cal.com" });
        Cal.config = Cal.config || {};
        Cal.config.forwardQueryParams = true;
        Cal.ns["15min"]("inline", {
          elementOrSelector: "#my-cal-inline-15min",
          config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
          calLink: CAL_LINK,
        });
        Cal.ns["15min"]("ui", {
          hideEventTypeDetails: false,
          layout: "month_view",
        });
      } catch {
        /* embed not ready yet — will retry on next effect */
      }
    };

    if (window.Cal && (window.Cal as any).loaded) {
      boot();
      return;
    }

    const existing = document.querySelector(`script[src="${EMBED_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", boot);
      return;
    }

    const script = document.createElement("script");
    script.type = "text/javascript";
    script.src = EMBED_SRC;
    script.async = true;
    script.onload = boot;
    document.head.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      id="my-cal-inline-15min"
      ref={containerRef}
      className="w-full min-h-[640px] overflow-y-auto rounded-2xl border border-border bg-surface"
    />
  );
}
