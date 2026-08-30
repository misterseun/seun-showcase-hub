import { useEffect, useRef } from "react";

/**
 * Inline Cal.com scheduler. Injects the official Cal embed bootstrap verbatim
 * after the container div is mounted, so window.Cal is defined by the loader
 * IIFE before the inline/ui calls run.
 */
export function CalEmbed() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.text = `
(function (C, A, L) { let p = function (a, ar) { a.q.push(ar); }; let d = C.document; C.Cal = C.Cal || function () { let cal = C.Cal; let ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; d.head.appendChild(d.createElement("script")).src = A; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }; const namespace = ar[1]; api.q = api.q || []; if(typeof namespace === "string"){cal.ns[namespace] = cal.ns[namespace] || api;p(cal.ns[namespace], ar);p(cal, ["initNamespace", namespace]);} else p(cal, ar); return;} p(cal, ar); }; })(window, "https://app.cal.com/embed/embed.js", "init");
Cal("init", "15min", {origin:"https://app.cal.com"});
Cal.config = Cal.config || {};
Cal.config.forwardQueryParams = true;
Cal.ns["15min"]("inline", {
  elementOrSelector:"#my-cal-inline-15min",
  config: {"layout":"month_view","useSlotsViewOnSmallScreen":"true"},
  calLink: "oluwaseun-lawal-cfqruu/15min",
});
Cal.ns["15min"]("ui", {"hideEventTypeDetails":false,"layout":"month_view"});
`;
    document.head.appendChild(script);

    return () => {
      script.remove();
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
