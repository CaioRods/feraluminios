import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Pillars } from "@/components/sections/Pillars";
import { Solutions } from "@/components/sections/Solutions";
import { Showreel } from "@/components/sections/Showreel";
import { About } from "@/components/sections/About";
import { Process } from "@/components/sections/Process";
import { ProjectsIndex } from "@/components/sections/ProjectsIndex";
import { Testimonials } from "@/components/sections/Testimonials";
import { CtaBand } from "@/components/sections/CtaBand";
import { Marquee } from "@/components/ui/Marquee";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description: site.description,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <Solutions />
      <Showreel />
      <About />
      <Process />
      <ProjectsIndex />

      <div className="border-y border-chalk/[0.06] bg-ink-2">
        <Marquee
          items={[
            "Janelas",
            "Portas",
            "Fachadas",
            "Móveis em alumínio",
            "Sob medida",
            "Fabricação própria",
            "Instalação",
          ]}
        />
      </div>

      <Testimonials />
      <CtaBand />
    </>
  );
}
