"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Code } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { Card } from "../ui/Card";

function TiltCard({ project }: { project: typeof portfolioData.projects[0] }) {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Set up motion values for cursor position tracking
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Set up spring configs for smooth rotation transitions
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [12, -12]), { stiffness: 150, damping: 22 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-12, 12]), { stiffness: 150, damping: 22 });

  function handleMouseMove(event: React.MouseEvent<HTMLDivElement, MouseEvent>) {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = event.clientX - rect.left - width / 2;
    const mouseY = event.clientY - rect.top - height / 2;
    
    // Normalize coordinates to range [-0.5, 0.5]
    x.set(mouseX / width);
    y.set(mouseY / height);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="perspective-1000 h-full w-full"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        className="h-full w-full transform-style-3d origin-center"
      >
        <a
          href={project.liveUrl || "#"}
          target="_blank"
          rel="noopener noreferrer"
          className="group block h-full"
        >
          <Card 
            hoverEffect={false}
            className="flex flex-col h-full overflow-hidden p-0 bg-[#16171a] border border-white/5 hover:border-white/15 transition-all duration-500 rounded-[2rem] shadow-xl hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative"
          >
            {/* Aspect Video Screenshot Container */}
            <div className="p-4 pb-0">
              <div className="aspect-video w-full relative overflow-hidden rounded-2xl border border-white/5 bg-zinc-950 shadow-md">
                {project.image ? (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 opacity-95 group-hover:opacity-100"
                    sizes="(max-w-768px) 100vw, 400px"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Code className="h-8 w-8 text-zinc-700" />
                  </div>
                )}
              </div>
            </div>

            {/* Content Details */}
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div className="space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                      {project.tags.slice(0, 3).join(" / ")}
                    </span>
                    <span className="text-[9px] px-2.5 py-0.5 rounded-full border border-teal-500/20 bg-teal-500/5 text-teal-400 font-bold uppercase tracking-wider">
                      BUILDING
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-zinc-200 transition-colors duration-300 uppercase tracking-wide font-sans">
                    {project.title.replace(" (In Progress)", "")}
                  </h3>
                </div>
                <p className="text-xs text-zinc-400 font-medium leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-6">
                <span className="text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors duration-300 uppercase tracking-wider">
                  PREVIEW BUILD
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
    </div>
  );
}

export function InProgressProjects() {
  const inProgressList = portfolioData.projects.filter(p => p.inProgress);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 70, damping: 18, mass: 0.8 },
    },
  };

  return (
    <section id="in-progress" className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase block mb-2">
            Active Builds
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-white uppercase heading-display tracking-tight">
            In-Progress Work
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-lg mt-2">
            These are active client projects or web modules currently under development with live demo previews.
          </p>
        </div>

        {/* 3D Tilt Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {inProgressList.map((project) => (
            <motion.div key={project.id} variants={itemVariants} className="h-full">
              <TiltCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
