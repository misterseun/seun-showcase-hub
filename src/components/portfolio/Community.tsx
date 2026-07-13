import { Section } from "./Section";

const items = [
  {
    org: "JCI Ibadan Elite",
    role: "Director of Business",
    description:
      "Leading the chapter's flagship 2026 presidential project — the Social Innovation Accelerator (SIA), a four-week virtual incubation programme for social entrepreneurs. Owning sponsorship strategy (including a BOI-targeted deck), concept design, and landing page / GTM.",
    impact: "2026 flagship programme in build phase.",
  },
  {
    org: "JCI Ibadan Elite",
    role: "Elite Health Drive — Grants Lead",
    description:
      "Managed grant documentation for a community health screening initiative — in-kind justification tables, volunteer rate logic, and the full submission package for a foundation grant panel.",
    impact: "Grant submission delivered · community screening delivered.",
  },
  {
    org: "Global Shapers — Lagos Hub",
    role: "Shaper",
    description:
      "Contributing to hub initiatives around youth economic participation, civic engagement, and Web3 literacy — bringing growth and GTM thinking into projects that don't usually get it.",
    impact: "Ongoing hub contribution.",
  },
];

export function Community() {
  return (
    <Section
      id="community"
      eyebrow="Community Impact"
      title={<>Systems-thinking, applied to civic problems.</>}
      intro="Outside of client work, I put the same systems-thinking into civic and community projects — because growth isn't just a business problem."
    >
      <ol className="relative border-l border-border pl-6 sm:pl-10 space-y-10">
        {items.map((it, i) => (
          <li key={i} data-reveal data-reveal-delay={String(i * 100)} className="relative">
            <span className="absolute -left-[33px] sm:-left-[45px] top-1.5 grid h-4 w-4 place-items-center rounded-full bg-primary ring-4 ring-background" />
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-xl font-medium">{it.org}</h3>
                <span className="text-xs uppercase tracking-[0.18em] text-primary">{it.role}</span>
              </div>
              <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{it.description}</p>
              <p className="mt-4 text-sm text-foreground/90 border-t border-border pt-3">
                <span className="text-muted-foreground">Impact · </span>{it.impact}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
