import { Section } from "./Section";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title={
        <>
          Six years of building growth engines — <span className="italic text-primary">and a few things on the side.</span>
        </>
      }
    >
      <div className="grid gap-10 md:grid-cols-5">
        <div data-reveal className="md:col-span-3 space-y-6 text-base sm:text-lg leading-relaxed text-muted-foreground">
          <p>
            I've spent the last six years running growth and marketing across fintech, entertainment, civic tech,
            and Web3. Right now I'm leading lifecycle and growth marketing at{" "}
            <span className="text-foreground">Elites Africa (Coinley Fintech)</span>, and I chair the Directorate
            of Business at <span className="text-foreground">JCI Ibadan Elite</span>, where we're shipping a 2026
            flagship incubation programme for social entrepreneurs.
          </p>
          <p>
            On the side, I co-founded <span className="text-foreground">Tracksy Entertainment</span>, a 360
            entertainment company working closely with Afrobeats artists on release strategy, brand, and
            audience-building. Different industry, same instinct — figure out the system, then make it move.
          </p>
          <p>
            Outside work I'm a Manchester United die-hard (I own the ups and — mostly — the downs honestly),
            an active JCI member, and a Global Shaper. Civic and community-building work isn't a footnote for
            me; it's where a lot of the interesting problems live. I'm deep into Afrobeats and the Nollywood
            ecosystem, and genuinely curious about how stablecoins and Web3 rails could reshape money movement
            across the continent.
          </p>
          <p>
            I've also shipped a couple of civic-tech side projects — one around fuel prices, another around
            election engagement — mostly because the problem was bugging me. I build things I care about, not
            just things clients pay me for.
          </p>
          <p className="text-foreground font-display italic text-xl sm:text-2xl leading-snug pt-4">
            "I like systems — in marketing, in football, in how a city organizes itself. If it can be made to
            work better, I want to be the one figuring out how."
          </p>
        </div>

        <aside data-reveal data-reveal-delay="120" className="md:col-span-2 space-y-4">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Currently</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li><span className="text-primary">→</span> Growth & Lifecycle · Elites Africa (Coinley)</li>
              <li><span className="text-primary">→</span> Director of Business · JCI Ibadan Elite</li>
              <li><span className="text-primary">→</span> Co-founder · Tracksy Entertainment</li>
              <li><span className="text-primary">→</span> Global Shaper · Lagos Hub</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Sectors</p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {["Fintech", "Web3", "Filmtech", "Traveltech", "Civic tech", "Music & Entertainment"].map((s) => (
                <span key={s} className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </Section>
  );
}
