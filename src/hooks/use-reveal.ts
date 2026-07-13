import { useEffect } from "react";
import { useRouterState } from "@tanstack/react-router";

export function useReveal() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  useEffect(() => {
    // Give the newly rendered route a tick to mount
    const raf = requestAnimationFrame(() => {
      const els = document.querySelectorAll<HTMLElement>("[data-reveal]:not(.reveal-in)");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const el = e.target as HTMLElement;
              const delay = el.dataset.revealDelay ?? "0";
              el.style.animationDelay = `${delay}ms`;
              el.classList.add("reveal-in");
              io.unobserve(el);
            }
          });
        },
        { threshold: 0.12 },
      );
      els.forEach((el) => {
        el.classList.add("reveal");
        io.observe(el);
      });
      (window as unknown as { __revealIO?: IntersectionObserver }).__revealIO = io;
    });
    return () => {
      cancelAnimationFrame(raf);
      const io = (window as unknown as { __revealIO?: IntersectionObserver }).__revealIO;
      io?.disconnect();
    };
  }, [pathname]);
}
