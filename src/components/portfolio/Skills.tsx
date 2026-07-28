import { Section } from "./Section";
import {
  TrendingUp,
  Mail,
  Rocket,
  Target,
  BarChart3,
  Users,
  Sparkles,
  Megaphone,
} from "lucide-react";

const services = [
  {
    icon: Rocket,
    title: "Growth Strategy",
    desc: "End-to-end growth systems — from acquisition loops to activation and retention frameworks.",
  },
  {
    icon: Mail,
    title: "Lifecycle & CRM",
    desc: "Email, push, and in-app journeys that turn signups into engaged, paying users.",
  },
  {
    icon: Target,
    title: "Go-to-Market",
    desc: "Positioning, messaging, and launch plans for new products and features across markets.",
  },
  {
    icon: Megaphone,
    title: "Brand & Content",
    desc: "Brand narrative, content engines, and campaigns for tech and creative products.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Experimentation",
    desc: "Funnel diagnostics, A/B testing, and dashboards that turn data into decisions.",
  },
  {
    icon: Users,
    title: "Community & Partnerships",
    desc: "Community building, influencer strategy, and partnership programmes that compound.",
  },
];

const skills = [
  "Growth Marketing",
  "Lifecycle & CRM",
  "GTM Strategy",
  "Product Marketing",
  "SEO & Content",
  "Performance Ads",
  "Web3 & Fintech Marketing",
  "Brand Strategy",
  "Copywriting",
  "Analytics (GA4, Mixpanel, Amplitude)",
  "Customer.io / Braze / Iterable",
  "Notion · Figma · Webflow",
];

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills & Services"
      title={
        <>
          What I do <span className="italic text-primary">best.</span>
        </>
      }
      intro="A toolkit built over six years of shipping growth for fintech, Web3, entertainment, and civic products."
    >
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <div
            key={s.title}
            data-reveal
            data-reveal-delay={`${i * 60}`}
            className="group rounded-2xl border border-border bg-surface p-6 hover:border-primary hover:bg-surface-elevated transition"
          >
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-primary/10 text-primary">
              <s.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-5 font-display text-2xl">{s.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>

      <div data-reveal className="mt-16">
        <div className="flex items-center gap-4 mb-6">
          <Sparkles className="h-4 w-4 text-primary" />
          <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Toolbox</p>
          <span className="h-px flex-1 bg-border" />
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((s) => (
            <span
              key={s}
              className="rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary transition"
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </Section>
  );
}
