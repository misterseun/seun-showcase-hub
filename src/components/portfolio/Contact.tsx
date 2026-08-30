import { ArrowUpRight, Linkedin, Instagram, Mail } from "lucide-react";
import { PageHeader } from "./PageHeader";
import { CalEmbed } from "./CalEmbed";

const CAL_LINK = "https://cal.com/oluwaseun-lawal-cfqruu/15min";

const socials = [
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/lawal-david/" },
  { icon: Instagram, label: "Instagram", href: "https://instagram.com/od_lawal" },
  { icon: Mail, label: "Email", href: "mailto:hello.misterseun@gmail.com" },
];

export function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title={
          <>
            You have a project? <span className="italic text-primary">Let's make it move.</span>
          </>
        }
        intro="Growth strategy, lifecycle, GTM, or just a jam on a hard positioning problem — my inbox is open."
      />
      <section className="pb-24">
        <div className="mx-auto max-w-6xl px-6">
          <div data-reveal data-reveal-delay="200" className="mt-6 flex flex-wrap gap-3">
            <a
              href={CAL_LINK}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground hover:opacity-90 transition"
            >
              Book a call
              <ArrowUpRight className="h-4 w-4 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition" />
            </a>
            <a
              href="mailto:hello.misterseun@gmail.com"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:border-primary hover:text-primary transition"
            >
              Send an email
            </a>
          </div>

          {/* Inline Cal.com scheduler */}
          <div data-reveal data-reveal-delay="280" className="mt-14">
            <div className="mb-4 flex items-center gap-4">
              <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                Or book a slot right here
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>
            <CalEmbed />
          </div>

          <div data-reveal data-reveal-delay="280" className="mt-14 flex items-center gap-4">
            <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">Find me</span>
            <span className="h-px flex-1 bg-border" />
            <div className="flex items-center gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.label}
                  className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground hover:border-primary hover:text-primary hover:bg-surface-elevated transition"
                >
                  <s.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <p data-reveal data-reveal-delay="360" className="mt-16 font-display italic text-2xl text-muted-foreground">
            Ibadan · Lagos · The internet.
          </p>
        </div>
      </section>
    </>
  );
}
