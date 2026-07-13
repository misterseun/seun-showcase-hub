import type { ReactNode } from "react";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
}) {
  return (
    <header className="pt-32 pb-8 grain-bg">
      <div className="mx-auto max-w-6xl px-6">
        <div data-reveal className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px w-8 bg-primary" />
          {eyebrow}
        </div>
        <h1
          data-reveal
          data-reveal-delay="80"
          className="mt-4 text-5xl sm:text-6xl md:text-7xl font-medium leading-[1.02] text-balance"
        >
          {title}
        </h1>
        {intro && (
          <p
            data-reveal
            data-reveal-delay="140"
            className="mt-6 max-w-2xl text-lg text-muted-foreground leading-relaxed text-balance"
          >
            {intro}
          </p>
        )}
      </div>
    </header>
  );
}
