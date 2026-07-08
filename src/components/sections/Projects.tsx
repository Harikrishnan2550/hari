"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Code } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { Card } from "../ui/Card";

function ProjectCard({ 
  project, 
  index, 
  total 
}: { 
  project: typeof portfolioData.projects[0]; 
  index: number; 
  total: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Monitor scroll progress of this specific card container to handle the "goes back" animation
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start start", "end start"]
  });

  // Slowly scale down, fade out, slide up, and tilt back the card once it sticks and is covered by the next card
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.3]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [0, -12]);
  const y = useTransform(scrollYProgress, [0, 1], [0, -30]);

  return (
    <div
      ref={cardRef}
      className="sticky w-full max-w-4xl mx-auto mb-20 sm:mb-32 origin-top"
      style={{
        // Stack cards with a stepped top offset so preceding cards' headers remain visible
        top: `calc(100px + ${index * 24}px)`,
        perspective: "1000px",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: -100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ type: "spring" as const, stiffness: 45, damping: 14, mass: 0.9 }}
      >
        <motion.div 
          style={{ 
            scale, 
            opacity, 
            rotateX, 
            y,
            transformStyle: "preserve-3d"
          }} 
          className="origin-top"
        >
          <a
            href={project.liveUrl || project.githubUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <Card 
              hoverEffect={false}
              className="flex flex-col md:flex-row h-auto overflow-hidden p-0 bg-[#16171a] border border-white/5 hover:border-white/15 transition-all duration-500 rounded-[2rem] shadow-[0_30px_70px_rgba(0,0,0,0.6)]"
            >
              
              {/* Left Side: Widescreen aspect-video Screenshot */}
              <div className="w-full md:w-3/5 p-4 flex items-center justify-center shrink-0">
                <div className="aspect-video w-full relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-950 shadow-inner">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover object-top group-hover:scale-[1.02] transition-transform duration-700 opacity-95 group-hover:opacity-100"
                      sizes="(max-w-768px) 100vw, 600px"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Code className="h-8 w-8 text-zinc-700" />
                    </div>
                  )}
                </div>
              </div>

              {/* Right Side: Info & Launch details */}
              <div className="p-6 sm:p-8 flex flex-col justify-between flex-grow">
                <div className="space-y-4">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                      {project.tags.slice(0, 3).join(" / ")}
                    </p>
                    <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-zinc-200 transition-colors duration-300 uppercase heading-display tracking-wide">
                      {project.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-400 font-medium leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-6">
                  <span className="text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors duration-300 uppercase tracking-wider">
                    Launch Site
                  </span>
                  
                  {/* Diagonal Arrow Circle */}
                  <div className="h-10 w-10 rounded-full border border-white/10 group-hover:border-white/30 bg-transparent flex items-center justify-center text-white group-hover:bg-white group-hover:text-[#121316] transition-all duration-500 shrink-0">
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </div>
              </div>

            </Card>
          </a>
        </motion.div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="flex items-end justify-between mb-16">
          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-white uppercase heading-display tracking-tight">
              Featured Work
            </h2>
          </div>
          
          <a 
            href={portfolioData.github} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold text-zinc-400 hover:text-white uppercase tracking-wider transition-colors duration-300 group"
          >
            Explore All Projects 
            <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
          </a>
        </div>

        {/* Stacking Card List Container */}
        <div className="relative mt-8 flex flex-col items-center">
          {portfolioData.projects
            .filter((p) => !p.inProgress)
            .map((project, idx, arr) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={idx} 
                total={arr.length} 
              />
            ))}
        </div>

      </div>
    </section>
  );
}
