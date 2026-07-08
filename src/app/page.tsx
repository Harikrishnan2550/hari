import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/ui/Marquee";
import { About } from "@/components/sections/About";
import { Projects } from "@/components/sections/Projects";
import { InProgressProjects } from "@/components/sections/InProgressProjects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Contact } from "@/components/sections/Contact";
import { FloatingBackground } from "@/components/ui/FloatingBackground";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-grow relative z-0 overflow-x-hidden">
        <FloatingBackground />
        <Hero />
        <Marquee />
        <About />
        <Projects />
        <InProgressProjects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

