import { createFileRoute } from "@tanstack/react-router";
import { Projects } from "@/components/portfolio/Projects";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Oluwaseun Lawal" },
      {
        name: "description",
        content:
          "Selected work across fintech, film, travel, music, and Web3 — positioning, lifecycle, GTM, and growth systems.",
      },
      { property: "og:title", content: "Projects — Oluwaseun Lawal" },
      {
        property: "og:description",
        content: "Growth engines, GTM launches, and the systems behind them.",
      },
    ],
  }),
  component: Projects,
});
