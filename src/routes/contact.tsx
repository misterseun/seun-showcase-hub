import { createFileRoute } from "@tanstack/react-router";
import { Contact } from "@/components/portfolio/Contact";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Oluwaseun Lawal" },
      {
        name: "description",
        content: "Growth strategy, lifecycle, GTM, or a hard positioning problem — get in touch.",
      },
      { property: "og:title", content: "Contact — Oluwaseun Lawal" },
      {
        property: "og:description",
        content: "You have a project? Let's make it move.",
      },
    ],
  }),
  component: Contact,
});
