"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import Image from "next/image";
import { portfolioData } from "@/data/portfolio";
import { Button } from "../ui/Button";

export function Hero() {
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
    <section id="home" className="relative min-h-screen pt-28 pb-12 px-6 flex flex-col justify-between bg-transparent overflow-hidden">
      <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-center my-auto">
        
        {/* Left Side: Header Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col space-y-6 text-left"
        >
          <motion.span 
            variants={itemVariants} 
            className="text-[10px] sm:text-xs font-bold tracking-[0.25em] text-zinc-500 uppercase"
          >
            Full Stack Web Development
          </motion.span>
          
          <motion.div variants={itemVariants} className="space-y-1">
            <h1 className="text-5xl sm:text-8xl md:text-9xl font-normal leading-[0.85] text-white uppercase heading-display tracking-tight">
              MERN STACK
            </h1>
            <h1 className="text-5xl sm:text-8xl md:text-9xl font-normal leading-[0.85] text-white uppercase heading-display tracking-tight">
              DEVELOPER
            </h1>
          </motion.div>

          <motion.p 
            variants={itemVariants} 
            className="max-w-lg text-sm sm:text-base text-zinc-400 font-medium leading-relaxed"
          >
            I build elegant, high-performing web applications that merge backend power, custom REST APIs, database schemas, and modern frontend interfaces.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-2">
            <a href="#projects">
              <Button variant="primary" className="h-12 px-6 gap-2 rounded-full">
                View My Work <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
            <a href="https://wa.me/918714302550" target="_blank" rel="noopener noreferrer">
              <Button variant="secondary" className="h-12 px-6 gap-2 rounded-full">
                Contact Me <ArrowUpRight className="h-4 w-4" />
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Right Side: Artwork & Background Accents */}
        <div className="lg:col-span-5 relative w-full flex justify-center lg:justify-end mt-8 lg:mt-0">
          
          {/* Circular Outline Vector Accent */}
          <div className="absolute top-1/2 left-1/2 lg:left-auto lg:right-[190px] -translate-x-1/2 -translate-y-1/2 lg:translate-x-1/2 lg:translate-y-1/2 w-[480px] h-[480px] rounded-full border border-white/[0.02] pointer-events-none z-0" />

          {/* Slow Spinning Sparkle Star */}
          <div className="absolute -top-4 right-12 z-20 text-white/20 animate-spin-slow pointer-events-none hidden sm:block">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0L14.6 9.4L24 12L14.6 14.6L12 24L9.4 14.6L0 12L9.4 9.4L12 0Z" />
            </svg>
          </div>

          {/* Ambient Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-white/[0.01] rounded-full blur-[100px] pointer-events-none z-0" />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[380px] aspect-[4/5] sm:h-[440px] rounded-2xl overflow-hidden border border-white/5 shadow-2xl bg-zinc-950 z-10"
          >
            {/* 1. Micro Dot Matrix Pattern */}
            <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] z-0 pointer-events-none" />

            {/* 2. Studio Backlight Spotlight Glow */}
            <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-64 h-64 rounded-full bg-white/[0.04] blur-3xl z-0 pointer-events-none" />

            {/* 3. Skewed Glass Card 1 (Rotated Right) */}
            <div className="absolute top-[22%] left-[5%] w-[90%] h-[55%] border border-white/10 bg-white/[0.01] rounded-3xl rotate-[15deg] transform origin-center z-0 pointer-events-none" />

            {/* 4. Skewed Glass Card 2 (Rotated Left) */}
            <div className="absolute top-[18%] left-[5%] w-[90%] h-[55%] border border-white/[0.03] bg-white/[0.005] rounded-3xl -rotate-[10deg] transform origin-center z-0 pointer-events-none" />

            <Image
              src="/hero.png"
              alt="Harikrishnan T - Portrait"
              fill
              priority
              className="object-cover object-top filter grayscale opacity-95 hover:grayscale-0 hover:opacity-100 transition-all duration-700 z-10"
              sizes="(max-w-768px) 100vw, 380px"
            />
          </motion.div>
        </div>
      </div>

      {/* Metrics Row Bar (bottom grid separator) */}
      <div className="max-w-6xl mx-auto w-full mt-16 border border-white/5 bg-white/[0.01] rounded-2xl overflow-hidden">
        <div className="grid grid-cols-2 md:grid-cols-4 text-center">
          <div className="py-8 px-4 flex flex-col justify-center border-b border-r md:border-b-0 border-white/5">
            <span className="text-3xl sm:text-4xl font-normal text-white heading-display">17</span>
            <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-2">Months Experience</span>
          </div>
          <div className="py-8 px-4 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/5">
            <span className="text-3xl sm:text-4xl font-normal text-white heading-display">10+</span>
            <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-2">Client Projects</span>
          </div>
          <div className="py-8 px-4 flex flex-col justify-center border-r md:border-r border-white/5">
            <span className="text-3xl sm:text-4xl font-normal text-white heading-display">100%</span>
            <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-2">Commitment to Quality</span>
          </div>
          <div className="py-8 px-4 flex flex-col justify-center">
            <span className="text-3xl sm:text-4xl font-normal text-white heading-display">VPS</span>
            <span className="text-[9px] font-bold tracking-widest text-zinc-500 uppercase mt-2">Deployments Managed</span>
          </div>
        </div>
      </div>
    </section>
  );
}
