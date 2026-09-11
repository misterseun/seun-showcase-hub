import { ArrowUpRight, ArrowDown, Download } from "lucide-react";
import { Link } from "@tanstack/react-router";
import cvAsset from "@/assets/oluwaseun-lawal-cv.pdf.asset.json";
import payazaLogo from "@/assets/payaza-logo.png.asset.json";
import tribesLogo from "@/assets/tribes-logo.png.asset.json";
import filmmakersMartLogo from "@/assets/filmmakers-mart-logo.png.asset.json";
import eieNigeriaLogo from "@/assets/eie-nigeria-logo.png.asset.json";
import travelbetaLogo from "@/assets/travelbeta-logo.png.asset.json";
import africanMusicLibraryLogo from "@/assets/african-music-library-logo.png.asset.json";
import dobleSeisLogo from "@/assets/doble-seis-logo.png.asset.json";
import stablezactLogo from "@/assets/stablezact-logo.png.asset.json";

const logos = [
  { name: "Payaza", src: payazaLogo.url },
  { name: "Tribes", src: tribesLogo.url },
  { name: "Filmmakers Mart", src: filmmakersMartLogo.url },
  { name: "Enough is Enough Nigeria", src: eieNigeriaLogo.url },
  { name: "Travelbeta", src: travelbetaLogo.url },
  { name: "African Music Library", src: africanMusicLibraryLogo.url },
  { name: "Doble Seis", src: dobleSeisLogo.url },
  { name: "Stablezact", src: stablezactLogo.url },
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
            href={cvAsset.url}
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
      <div className="mt-24 py-6" data-reveal data-reveal-delay="400">
        <div className="mx-auto max-w-6xl px-6 mb-5">
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Trusted by teams at:</p>
        </div>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused]">
            {[...logos, ...logos].map((logo, i) => {
              const isAml = logo.name === "African Music Library";
              return (
                <div
                  key={i}
                  className={`mx-10 flex shrink-0 items-center justify-center ${isAml ? "h-[6.5rem] w-[15.6rem]" : "h-20 w-48"}`}
                >
                  <img
                    src={logo.src}
                    alt={`${logo.name} logo`}
                    className={`w-auto object-contain opacity-80 transition hover:opacity-100 ${isAml ? "max-h-[15.6px] max-w-[14.3rem]" : "max-h-12 max-w-[11rem]"}`}
                    loading={i < logos.length ? "eager" : "lazy"}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
