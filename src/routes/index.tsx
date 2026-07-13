import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/portfolio/Nav";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Projects } from "@/components/portfolio/Projects";
import { Community } from "@/components/portfolio/Community";
import { Certifications } from "@/components/portfolio/Certifications";
import { Writing } from "@/components/portfolio/Writing";
import { Speaking } from "@/components/portfolio/Speaking";
import { Testimonials } from "@/components/portfolio/Testimonials";
import { Contact } from "@/components/portfolio/Contact";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <About />
      <Projects />
      <Community />
      <Certifications />
      <Writing />
      <Speaking />
      <Testimonials />
      <Contact />
    </main>
  );
}
