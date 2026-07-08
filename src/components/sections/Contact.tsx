"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Github, ArrowUpRight } from "lucide-react";
import { portfolioData } from "@/data/portfolio";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";

export function Contact() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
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
    <section id="contact" className="py-28 px-6 bg-transparent relative border-t border-white/5">
      <div className="max-w-6xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.15 }}
        >
          <Card className="bg-[#18191b]/40 border border-white/5 p-8 sm:p-12 md:p-16 rounded-[2rem] shadow-2xl relative overflow-hidden">
            {/* Ambient Background Radial */}
            <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

            {/* Slow Spinning Sparkle Star Background Decorations */}
            <div className="absolute bottom-6 left-12 text-white/[0.02] animate-spin-slow pointer-events-none hidden md:block">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </div>
            <div className="absolute top-8 right-24 text-white/[0.02] animate-spin-slow pointer-events-none hidden md:block">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
              </svg>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
              
              {/* Left Column: Call to Action Header */}
              <div className="lg:col-span-7 space-y-8">
                <div className="space-y-1">
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal leading-[0.9] text-white uppercase heading-display tracking-tight">
                    Let&apos;s Create
                  </h2>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal leading-[0.9] text-white uppercase heading-display tracking-tight">
                    Something
                  </h2>
                  <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal leading-[0.9] text-white uppercase heading-display tracking-tight">
                    Extraordinary
                  </h2>
                </div>

                <p className="text-sm sm:text-base text-zinc-400 font-medium max-w-md">
                  I&apos;m currently available for freelance projects, full-time opportunities, and collaborative contracts.
                </p>
                <a href="https://wa.me/918714302550" target="_blank" rel="noopener noreferrer" className="inline-block pt-2">
                  <Button variant="primary" className="h-12 px-6 gap-2 rounded-full">
                    Let&apos;s Work Together <ArrowUpRight className="h-4 w-4" />
                  </Button>
                </a>
              </div>

              {/* Right Column: Direct Contact Info List */}
              <div className="lg:col-span-5 space-y-6 lg:pl-8 border-t lg:border-t-0 lg:border-l border-white/5 pt-8 lg:pt-0">
                
                {/* Phone Item */}
                <div className="flex items-center gap-4 group">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors duration-300">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-zinc-500 block uppercase tracking-widest mb-0.5">
                      Phone Number
                    </span>
                    <a
                      href="https://wa.me/918714302550"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-zinc-300 transition-colors duration-300"
                    >
                      {portfolioData.phone}
                    </a>
                  </div>
                </div>

                {/* Location Item */}
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-zinc-400">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-zinc-500 block uppercase tracking-widest mb-0.5">
                      Current Location
                    </span>
                    <span className="text-sm font-semibold text-white">
                      Athavanad, Malappuram, Kerala
                    </span>
                  </div>
                </div>

                {/* Github Link Item */}
                <div className="flex items-center gap-4 group">
                  <div className="h-10 w-10 rounded-xl bg-white/[0.03] border border-white/5 flex items-center justify-center text-zinc-400 group-hover:text-white transition-colors duration-300">
                    <Github className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="text-[9px] font-bold text-zinc-500 block uppercase tracking-widest mb-0.5">
                      GitHub Profile
                    </span>
                    <a
                      href={portfolioData.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-white hover:text-zinc-300 transition-colors duration-300"
                    >
                      github.com/Harikrishnan2550
                    </a>
                  </div>
                </div>

              </div>

            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
