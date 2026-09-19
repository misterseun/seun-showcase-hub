import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </div>
        <h2
          data-reveal
          data-reveal-delay="80"
          className="mt-4 text-4xl sm:text-5xl md:text-6xl font-medium leading-[1.05] text-balance max-w-3xl"
        >
          {title}
        </h2>
        {intro && (
          <p
            data-reveal
            data-reveal-delay="140"
            className="mt-5 max-w-2xl text-base sm:text-lg text-muted-foreground leading-relaxed text-balance"
          >
            {intro}
          </p>
        )}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}
