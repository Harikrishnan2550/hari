"use client";

import { motion } from "framer-motion";
import { Search, Target, PenTool, Code, Rocket } from "lucide-react";

const steps = [
  {
    num: "01",
    label: "Analyze",
    desc: "Scoping client goals, user flows, and database specifications in detail.",
    icon: Search
  },
  {
    num: "02",
    label: "Architect",
    desc: "Designing scalable database schemas, API routes, and backend structures.",
    icon: Target
  },
  {
    num: "03",
    label: "Construct",
    desc: "Coding custom server controllers, middleware, and component pages.",
    icon: PenTool
  },
  {
    num: "04",
    label: "Integrate",
    desc: "Connecting API endpoints with front-end states, authentication, and tools.",
    icon: Code
  },
  {
    num: "05",
    label: "Deploy",
    desc: "Running production builds, optimizing SEO, and hosting live on Hostinger VPS.",
    icon: Rocket
  }
];

export function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring" as const, stiffness: 70, damping: 18, mass: 0.8 },
    },
  };

  return (
    <section className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase block mb-2">
            Workflow
          </span>
          <h2 className="text-3xl sm:text-5xl font-normal text-white uppercase heading-display tracking-tight">
            Development Process
          </h2>
          <div className="h-1 w-12 bg-zinc-700 mx-auto rounded-full mt-4" />
        </div>

        {/* Steps Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
          className="grid grid-cols-1 md:grid-cols-5 gap-8 items-start"
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                variants={itemVariants}
                className="process-line space-y-4 text-center md:text-left z-10"
              >
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <span className="text-xs font-bold tracking-wider text-zinc-500 font-mono">
                    {step.num}
                  </span>
                  <span className="text-xs font-semibold tracking-widest text-zinc-500 uppercase">
                    {step.label}
                  </span>
                </div>

                <p className="text-[11px] sm:text-xs text-zinc-400 leading-relaxed font-medium">
                  {step.desc}
                </p>

                <div className="h-11 w-11 rounded-full bg-white/[0.02] border border-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/[0.05] transition-all duration-300 mx-auto md:mx-0">
                  <Icon className="h-4.5 w-4.5" />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
