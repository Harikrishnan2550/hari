"use client";

import { motion } from "framer-motion";
import { 
  Code2, Cpu, Database, Layers, Server, TrendingUp, 
  GraduationCap, Award 
} from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Card } from "../ui/Card";
import { Badge } from "../ui/Badge";

const capabilities = [
  {
    icon: Code2,
    title: "Frontend Development",
    desc: "Crafting highly responsive, clean user interfaces utilizing React.js, Next.js, and Tailwind CSS."
  },
  {
    icon: Cpu,
    title: "Backend Development",
    desc: "Building secure, scalable RESTful APIs, routing mechanisms, and server controllers in Express."
  },
  {
    icon: Database,
    title: "Database Design",
    desc: "Designing flexible schemas, indexes, and document structures using MongoDB & Mongoose."
  },
  {
    icon: Layers,
    title: "State Management",
    desc: "Structuring clean, decoupled client state stores using Zustand for lightweight state handling."
  },
  {
    icon: Server,
    title: "VPS & Deployments",
    desc: "Managing custom servers, SSL setups, custom domains, and hosting on Hostinger & DigitalOcean."
  },
  {
    icon: TrendingUp,
    title: "Performance & SEO",
    desc: "Optimizing application bundle sizes, SEO tags, caching mechanisms, and load benchmarks."
  }
];

export function About() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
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
    <section id="about" className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        
        {/* Left Column: Core Capabilities */}
        <div id="capabilities" className="lg:col-span-7 space-y-12">
          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
              Skills
            </span>
            <h2 className="text-3xl sm:text-5xl font-normal text-white uppercase heading-display tracking-tight">
              Core Capabilities
            </h2>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.15 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-8"
          >
            {capabilities.map((cap) => {
              const Icon = cap.icon;
              return (
                <motion.div key={cap.title} variants={itemVariants} className="space-y-3">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">
                    {cap.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-medium">
                    {cap.desc}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Right Column: Tools & Education */}
        <div className="lg:col-span-5 space-y-12">
          {/* Tools Grid */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold tracking-[0.25em] text-zinc-500 uppercase">
              Tools & Technologies
            </h3>
            
            <Card className="bg-white/[0.01] border-white/5 rounded-2xl p-6">
              <div className="flex flex-wrap gap-2.5">
                {portfolioData.skills.flatMap(s => s.skills).map((skill) => (
                  <Badge key={skill.name} variant="secondary" className="bg-white/5 text-zinc-300">
                    {skill.name}
                  </Badge>
                ))}
              </div>
            </Card>
          </div>

          {/* Education & Certifications */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold tracking-[0.25em] text-zinc-500 uppercase">
              Certifications & Education
            </h3>

            <div className="space-y-4">
              {portfolioData.certifications.map((cert, idx) => (
                <Card key={idx} className="bg-white/[0.01] hover:bg-white/[0.02] border-white/5 rounded-2xl p-5 flex items-start gap-4">
                  <div className="h-9 w-9 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <Award className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-semibold text-zinc-400">
                      {cert.issuer} &bull; {cert.period}
                    </p>
                  </div>
                </Card>
              ))}

              {portfolioData.education.map((edu, idx) => (
                <Card key={idx} className="bg-white/[0.01] hover:bg-white/[0.02] border-white/5 rounded-2xl p-5 flex items-start gap-4">
                  <div className="h-9 w-9 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-white shrink-0 mt-0.5">
                    <GraduationCap className="h-4.5 w-4.5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider">
                      {edu.degree}
                    </h4>
                    <p className="text-xs font-semibold text-zinc-400">
                      {edu.institution} &bull; {edu.period}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
