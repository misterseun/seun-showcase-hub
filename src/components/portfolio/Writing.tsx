import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";

const articles = [
  {
    title: "SEO vs GEO",
    blurb: "Are we evolving or just playing catch-up in the age of AI?",
    href: "#",
  },
  {
    title: "When Customers Do the Marketing: The Thompson 23 X Effect",
    blurb: "Breaking down the viral momentum behind a real customer-led campaign.",
    href: "#",
  },
  {
    title: "The Vitamin–Painkiller Spectrum of Product Value",
    blurb: "A deep dive into consumer psychology, urgency, and perceived product necessity.",
    href: "#",
  },
  {
    title: "How Are You Taking Your Customers to Their Promised Land?",
    blurb: "Building experiences that move customers toward their goals and aspirations.",
    href: "#",
  },
];

export function Writing() {
  return (
    <Section
      id="writing"
      eyebrow="Writing"
      title={<>Notes on growth, positioning, and the weird corners of marketing.</>}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        {articles.map((a, i) => (
          <a
            key={a.title}
            href={a.href}
            target="_blank"
            rel="noreferrer"
            data-reveal
            data-reveal-delay={String((i % 2) * 100)}
            className="group flex flex-col rounded-2xl border border-border bg-surface p-6 hover:border-primary/60 hover:bg-surface-elevated transition"
          >
            <div className="flex items-start justify-between gap-4">
              <h3 className="text-xl font-medium leading-snug">{a.title}</h3>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-muted-foreground group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
            </div>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{a.blurb}</p>
            <p className="mt-6 text-xs uppercase tracking-[0.18em] text-primary">Read on Medium →</p>
          </a>
        ))}
      </div>
    </Section>
  );
}
