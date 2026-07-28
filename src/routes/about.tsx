import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/portfolio/About";
import { PhotoGrid } from "@/components/portfolio/PhotoGrid";
import { Community } from "@/components/portfolio/Community";
import { Certifications } from "@/components/portfolio/Certifications";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Oluwaseun Lawal" },
      {
        name: "description",
        content:
          "Six years running growth and marketing across fintech, entertainment, civic tech, and Web3. About Oluwaseun Lawal.",
      },
      { property: "og:title", content: "About — Oluwaseun Lawal" },
      {
        property: "og:description",
        content: "Growth, lifecycle, GTM — and a few things on the side.",
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <About />
      <PhotoGrid />
      <Community />
      <Certifications />
    </>
  );
}
