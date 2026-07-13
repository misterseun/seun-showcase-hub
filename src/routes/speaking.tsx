import { createFileRoute } from "@tanstack/react-router";
import { Speaking } from "@/components/portfolio/Speaking";

export const Route = createFileRoute("/speaking")({
  head: () => ({
    meta: [
      { title: "Speaking — Oluwaseun Lawal" },
      {
        name: "description",
        content: "Talks, panels, and community leadership across marketing, civic tech, and Web3.",
      },
      { property: "og:title", content: "Speaking — Oluwaseun Lawal" },
      {
        property: "og:description",
        content: "Talks, panels, and the rooms I show up in.",
      },
    ],
  }),
  component: Speaking,
});
