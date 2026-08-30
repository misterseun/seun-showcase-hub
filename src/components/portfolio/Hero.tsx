import { ArrowUpRight, ArrowDown, Download } from "lucide-react";
import { Link } from "@tanstack/react-router";
import cvAsset from "@/assets/oluwaseun-lawal-cv.pdf.asset.json";

const logos = [
  "Elites Africa",
  "Coinley",
  "Rollpay Africa",
  "Filmmakers Mart",
  "Travelbeta",
  "African Music Library",
  "Whip Music Africa",
  "EiE Nigeria",
  "DSE Africa",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 pb-16 grain-bg">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-8 bg-primary" />
          Growth · Lifecycle · GTM
        </div>
        <h1
          data-reveal
          data-reveal-delay="80"
          className="mt-6 text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-medium leading-[0.95] text-balance"
        >
          Oluwaseun <span className="italic text-primary">Lawal</span>.
        </h1>
        <p
          data-reveal
          data-reveal-delay="160"
          className="mt-6 text-xl sm:text-2xl font-display italic text-muted-foreground"
        >
          Growth &amp; Marketing Professional
        </p>
        <p
          data-reveal
          data-reveal-delay="220"
          className="mt-8 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed text-balance"
        >
          I build and scale marketing systems that drive growth for tech and creative products —
          from fintech and Web3 to entertainment and civic platforms.
        </p>
        <div data-reveal data-reveal-delay="300" className="mt-10 flex flex-wrap gap-3">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
          >
            View my work
            <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </Link>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
          >
            Let's talk
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <a
            href="/oluwaseun-lawal-cv.pdf"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
          >
            View CV
            <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </div>

      {/* Marquee */}
      <div className="mt-24 border-y border-border bg-surface/60 py-6" data-reveal data-reveal-delay="400">
        <div className="mx-auto max-w-6xl px-6 mb-4">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Selected collaborations</p>
        </div>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((name, i) => (
              <div
                key={i}
                className="mx-6 flex items-center gap-3 whitespace-nowrap font-display text-xl sm:text-2xl text-muted-foreground/80 hover:text-foreground transition"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-primary/70" />
                {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
