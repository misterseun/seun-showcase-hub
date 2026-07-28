import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/portfolio/Hero";
import { Skills } from "@/components/portfolio/Skills";
import { Testimonials } from "@/components/portfolio/Testimonials";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Oluwaseun Lawal — Growth & Marketing Professional" },
      {
        name: "description",
        content:
          "Growth, lifecycle, and GTM systems for fintech, Web3, entertainment, and civic products. Six years of building growth engines.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />
      <Skills />
      <Testimonials />
    </>
  );
}
