import { ArrowUpRight } from "lucide-react";

type Project = {
  title: string;
  category: string;
  role: string;
  description: string;
  outcome: string;
  href: string;
  cover: { bg: string; fg: string; mark: string };
};

const projects: Project[] = [
  {
    title: "Elites Africa",
    category: "Fintech / Web3",
    role: "Lifecycle & Growth Marketing",
    description:
      "KYC and activation email journeys, multi-week content calendars across product tracks, a UGC creator program, and Telegram community infra for a crypto off-ramp and bill payment product.",
    outcome: "Full lifecycle system: activation, retention, community.",
    href: "#",
    cover: { bg: "#0F3B2E", fg: "#E7C08A", mark: "EA" },
  },
  {
    title: "African Music Library",
    category: "Music / Culture",
    role: "SEO Strategy",
    description:
      "Led SEO strategy and content optimization for a cultural music archive targeting high-intent Afrobeats and cultural search demand.",
    outcome: "142% organic traffic lift · top-10 rankings on high-intent cultural queries.",
    href: "#",
    cover: { bg: "#F4EADB", fg: "#0F3B2E", mark: "AML" },
  },
  {
    title: "Rollpay Africa",
    category: "Filmtech",
    role: "GTM Launch",
    description:
      "Owned go-to-market for a film-industry payroll product — positioning, partnerships, and integrated campaigns driving early adoption across African film production companies.",
    outcome: "Built a repeatable market-expansion framework.",
    href: "#",
    cover: { bg: "#1B1B1B", fg: "#E5C07A", mark: "RP" },
  },
  {
    title: "Travelbeta",
    category: "Traveltech",
    role: "Performance Marketing",
    description:
      "Built and scaled a paid growth engine combining Search, Performance Max, and video — with structured tracking systems capturing high-intent travel demand.",
    outcome: "Repeatable performance playbook across acquisition channels.",
    href: "#",
    cover: { bg: "#EFE6D9", fg: "#B45325", mark: "TB" },
  },
  {
    title: "Filmmakers Mart",
    category: "Filmtech / Marketplace",
    role: "Vendor & User Acquisition",
    description:
      "Designed and executed vendor growth strategy for a filmmaking marketplace — aligning paid acquisition, referrals, and automated onboarding.",
    outcome: "Scaled marketplace supply across production categories.",
    href: "#",
    cover: { bg: "#2A1F3D", fg: "#F4C36B", mark: "FM" },
  },
  {
    title: "Tribes",
    category: "Consumer / Mobility",
    role: "Repositioning & GTM",
    description:
      "Repositioned the website and go-to-market strategy for a motorcycle rider group coordination app — sharper narrative, tighter conversion path.",
    outcome: "New positioning shipped end-to-end.",
    href: "https://tribes.zone",
    cover: { bg: "#F4EADB", fg: "#1B1B1B", mark: "TR" },
  },
];

export function Projects() {
  return (
    <section className="pt-32 pb-24 grain-bg">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-8 bg-primary" />
          Portfolio · 2020 / Present
        </div>
        <h1
          data-reveal
          data-reveal-delay="80"
          className="mt-4 text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.02] text-balance"
        >
          Work.
        </h1>
        <p
          data-reveal
          data-reveal-delay="140"
          className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed text-balance"
        >
          A focused look at brands across fintech, film, travel, music, and Web3 where I've led
          positioning, lifecycle, and growth systems.
        </p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, i) => (
            <a
              key={p.title}
              href={p.href}
              target={p.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              data-reveal
              data-reveal-delay={String((i % 3) * 80)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface hover:border-primary/50 hover:shadow-[0_8px_30px_-12px_rgba(0,0,0,0.15)] transition-all duration-300"
            >
              <div
                className="relative aspect-[4/3] flex items-center justify-center overflow-hidden"
                style={{ backgroundColor: p.cover.bg, color: p.cover.fg }}
              >
                <span className="font-display text-6xl sm:text-7xl font-medium tracking-tight">
                  {p.cover.mark}
                </span>
                <span className="absolute bottom-4 left-4 text-[10px] uppercase tracking-[0.2em] opacity-80">
                  {p.title}
                </span>
              </div>
              <div className="flex flex-col flex-1 p-6">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {p.category}
                </p>
                <h3 className="mt-2 text-2xl font-medium leading-tight">{p.title}</h3>
                <p className="mt-1 text-sm text-primary">{p.role}</p>
                <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">
                  {p.description}
                </p>
                <p className="mt-4 pt-4 border-t border-border text-sm">{p.outcome}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-primary">
                  View case study
                  <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
