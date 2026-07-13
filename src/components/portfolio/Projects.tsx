import { ArrowUpRight } from "lucide-react";
import { Section } from "./Section";

const projects = [
  {
    title: "African Music Library",
    role: "SEO Strategy",
    description:
      "Led SEO strategy and content optimization for a cultural music archive, targeting high-intent Afrobeats and cultural search demand.",
    outcome: "142% increase in organic traffic · top-10 rankings for high-intent cultural keywords",
    href: "#",
  },
  {
    title: "Rollpay Africa",
    role: "GTM Launch",
    description:
      "Owned go-to-market for a film-industry payroll product — positioning, partnerships, and integrated campaigns that drove early adoption across African film production companies.",
    outcome: "Built a repeatable market-expansion framework (completed engagement — Rollpay no longer active).",
    href: "#",
  },
  {
    title: "Travelbeta Nigeria",
    role: "Performance Marketing",
    description:
      "Built and scaled a paid growth engine combining Search, Performance Max, and video — with structured tracking systems capturing high-intent travel demand.",
    outcome: "Repeatable performance playbook across acquisition channels.",
    href: "#",
  },
  {
    title: "Filmmakers Mart",
    role: "Vendor & User Acquisition",
    description:
      "Designed and executed vendor growth strategy for a filmmaking marketplace — aligning paid acquisition, referrals, and automated onboarding.",
    outcome: "Scaled marketplace supply across production categories.",
    href: "#",
  },
  {
    title: "Elites Africa (Coinley Fintech)",
    role: "Lifecycle & Growth Marketing",
    description:
      "Built KYC and post-KYC activation email journeys, ran a multi-week content calendar across product tracks, launched a UGC creator program and Telegram community infra for a crypto off-ramp and bill payment product.",
    outcome: "Full lifecycle system: activation, retention, community.",
    href: "#",
  },
  {
    title: "Tribes",
    role: "Repositioning & GTM",
    description:
      "Repositioned the website and go-to-market strategy for a motorcycle rider group coordination app — sharper narrative, tighter conversion path.",
    outcome: "New positioning shipped end-to-end.",
    href: "https://tribes.zone",
  },
];

export function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Selected Work"
      title={<>Growth engines, GTM launches, and the systems behind them.</>}
      intro="A slice of the products I've helped position, launch, and scale across fintech, film, travel, music, and Web3."
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <a
            key={p.title}
            href={p.href}
            target={p.href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            data-reveal
            data-reveal-delay={String((i % 3) * 80)}
            className="group relative flex flex-col rounded-2xl border border-border bg-surface p-6 hover:border-primary/60 hover:bg-surface-elevated transition-all duration-300"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs uppercase tracking-[0.18em] text-primary">{p.role}</p>
                <h3 className="mt-2 text-2xl font-medium leading-tight">{p.title}</h3>
              </div>
              <ArrowUpRight className="h-5 w-5 text-muted-foreground transition group-hover:text-primary group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">{p.description}</p>
            <div className="mt-6 border-t border-border pt-4 text-sm text-foreground/90">
              {p.outcome}
            </div>
          </a>
        ))}
      </div>
    </Section>
  );
}
