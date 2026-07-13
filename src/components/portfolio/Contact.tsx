import { ArrowUpRight, Linkedin, Twitter, Instagram, Mail, MessageCircle } from "lucide-react";

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/lawal-david/" },
  { icon: Twitter, label: "Twitter / X", href: "https://twitter.com/od_lawal" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/od_lawal" },
  { icon: MessageCircle, label: "WhatsApp", href: "https://wa.me/2340000000000" },
  { icon: Mail, label: "Email", href: "mailto:hello@example.com" },
];

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 pt-24 sm:pt-32 pb-12 grain-bg">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-8 bg-primary" />
          Contact
        </div>
        <h2
          data-reveal
          data-reveal-delay="80"
          className="mt-4 text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.02] text-balance max-w-4xl"
        >
          You have a project? <span className="italic text-primary">Let's make it move.</span>
        </h2>
        <p data-reveal data-reveal-delay="140" className="mt-6 max-w-xl text-lg text-muted-foreground">
          Growth strategy, lifecycle, GTM, or just a jam on a hard positioning problem — my inbox is open.
        </p>

        <div data-reveal data-reveal-delay="200" className="mt-10 flex flex-wrap gap-3">
          <a
            href="https://calendly.com/"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
          >
            Book a call
            <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
          </a>
          <a
            href="mailto:hello@example.com"
            className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
          >
            Send an email
          </a>
        </div>

        <div data-reveal data-reveal-delay="280" className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-border bg-surface px-4 py-3 hover:border-primary/60 transition"
            >
              <span className="flex items-center gap-3">
                <s.icon className="h-4 w-4 text-primary" />
                <span className="text-sm">{s.label}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition" />
            </a>
          ))}
        </div>

        <footer className="mt-20 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-border pt-8 text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} Oluwaseun Lawal. All good things built.</p>
          <p className="font-display italic">Ibadan · Lagos · The internet.</p>
        </footer>
      </div>
    </section>
  );
}
