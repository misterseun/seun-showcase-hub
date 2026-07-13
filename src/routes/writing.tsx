import { createFileRoute } from "@tanstack/react-router";
import { Writing } from "@/components/portfolio/Writing";

export const Route = createFileRoute("/writing")({
  head: () => ({
    meta: [
      { title: "Writing — Oluwaseun Lawal" },
      {
        name: "description",
        content: "Essays on growth, positioning, and the weird corners of marketing.",
      },
      { property: "og:title", content: "Writing — Oluwaseun Lawal" },
      {
        property: "og:description",
        content: "Notes on growth, positioning, and the weird corners of marketing.",
      },
    ],
  }),
  component: Writing,
});
