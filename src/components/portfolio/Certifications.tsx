import { Award } from "lucide-react";
import { Section } from "./Section";

const certs = [
  { name: "CXL — Product Positioning", issuer: "CXL Institute" },
  { name: "Google Analytics Certification", issuer: "Google" },
  { name: "Meta Blueprint — Media Buying", issuer: "Meta" },
  { name: "Google Ads — Search & PMax", issuer: "Google" },
  { name: "HubSpot Inbound Marketing", issuer: "HubSpot Academy" },
  { name: "SEO Fundamentals", issuer: "Semrush Academy" },
];

export function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title={<>Sharpening the toolkit, deliberately.</>}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certs.map((c, i) => (
          <div
            key={c.name}
            data-reveal
            data-reveal-delay={String((i % 3) * 80)}
            className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 hover:border-primary/50 transition"
          >
            <div className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <Award className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-medium leading-tight">{c.name}</p>
              <p className="text-sm text-muted-foreground mt-1">{c.issuer}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
