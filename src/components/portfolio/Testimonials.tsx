import { Quote } from "lucide-react";
import { Section } from "./Section";

const quotes = [
  {
    quote:
      "Working with Seun is truly amazing. Over the past year, he has proven himself to be an outstanding performance marketer, consistently delivering high-quality work that exceeds expectations.",
    name: "Jane Anyaoha",
    role: "Digital & Communications Lead, Travelbeta",
  },
  {
    quote:
      "Seun is one of the very few marketers I've worked with who genuinely understands business beyond just content and campaigns. A lot of the growth, visibility, and opportunities we've had at Filmmakers Mart came from his ability to think ahead and execute properly.",
    name: "Eric Okyerefo",
    role: "CEO, Filmmakers Mart",
  },
  {
    quote:
      "One thing Seun did almost immediately was bring order to our marketing. Campaigns became more intentional, communication improved, and there was finally clear direction. He introduced proper documentation and structure to our processes.",
    name: "Chioma Paul-Dike",
    role: "CPO, Rollpay Africa",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials" eyebrow="Testimonials" title={<>Words from the people I've built with.</>}>
      <div className="grid gap-6 md:grid-cols-3">
        {quotes.map((q, i) => (
          <figure
            key={i}
            data-reveal
            data-reveal-delay={String(i * 100)}
            className="flex flex-col rounded-2xl border border-border bg-surface p-6"
          >
            <Quote className="h-8 w-8 text-primary/60" />
            <blockquote className="mt-4 text-base leading-relaxed text-foreground/90 flex-1">
              "{q.quote}"
            </blockquote>
            <figcaption className="mt-6 border-t border-border pt-4">
              <p className="font-medium">{q.name}</p>
              <p className="text-sm text-muted-foreground mt-1">{q.role}</p>
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
