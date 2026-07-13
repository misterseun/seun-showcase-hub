import { Mic } from "lucide-react";
import { Section } from "./Section";

const talks = [
  {
    event: "JCI Ibadan Elite — Directorate of Business",
    topic: "Designing the Social Innovation Accelerator (SIA)",
    date: "2025 · Ibadan, NG",
  },
  {
    event: "Global Shapers Lagos — Community Convening",
    topic: "Growth thinking for civic projects",
    date: "2024 · Lagos, NG",
  },
  {
    event: "Marketing Community Panel",
    topic: "Lifecycle & activation for fintech in Africa",
    date: "2024 · Virtual",
  },
];

export function Speaking() {
  return (
    <Section
      id="speaking"
      eyebrow="Speaking & Leadership"
      title={<>Talks, panels, and the rooms I show up in.</>}
    >
      <div className="divide-y divide-border rounded-2xl border border-border bg-surface">
        {talks.map((t, i) => (
          <div
            key={i}
            data-reveal
            data-reveal-delay={String(i * 80)}
            className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-4 sm:gap-6 p-5 sm:p-6 hover:bg-surface-elevated transition"
          >
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary shrink-0">
              <Mic className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-medium truncate">{t.event}</p>
              <p className="text-sm text-muted-foreground mt-1">{t.topic}</p>
            </div>
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground shrink-0">{t.date}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}
