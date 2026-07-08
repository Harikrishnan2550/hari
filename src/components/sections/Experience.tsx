"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Card } from "../ui/Card";

export function Experience() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { type: "spring" as const, stiffness: 70, damping: 18, mass: 0.8 },
    },
  };

  return (
    <section id="experience" className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase block mb-2">
            History
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-white uppercase heading-display tracking-tight">
            Work Experience
          </h2>
          <div className="h-1 w-12 bg-zinc-700 mx-auto rounded-full mt-4" />
        </div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="relative border-l border-white/5 ml-4 space-y-12"
        >
          {portfolioData.experiences.map((exp) => (
            <motion.div
              key={exp.id}
              variants={itemVariants}
              className="relative pl-8 group"
            >
              {/* Timeline dot */}
              <span className="absolute -left-[11px] top-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-white/5 bg-[#121316] text-zinc-500 group-hover:border-white/20 group-hover:text-white transition-all duration-300">
                <Briefcase className="h-2.5 w-2.5" />
              </span>

              <Card className="bg-white/[0.01] hover:bg-white/[0.02] border-white/5 group-hover:border-white/10 p-6 transition-all duration-500 rounded-2xl">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-zinc-200 transition-colors duration-300 uppercase tracking-wider">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-semibold text-zinc-400">
                      {exp.company}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-zinc-400 bg-white/5 border border-white/5 px-3 py-1 rounded-full w-fit shrink-0">
                    <Calendar className="h-3.5 w-3.5" />
                    {exp.period}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-zinc-400 mb-4 leading-relaxed font-medium">
                  {exp.description}
                </p>

                <ul className="space-y-2">
                  {exp.points.map((point, idx) => (
                    <li key={idx} className="flex items-start text-xs sm:text-sm text-zinc-400 leading-relaxed font-medium">
                      <span className="mr-2 text-zinc-600 select-none">&bull;</span>
                      <span className="flex-1 leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
