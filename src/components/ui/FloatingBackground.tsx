"use client";

import React from "react";

export function FloatingBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* --- ACTIVE GLOWING GRADIENT BLOBS (NEBULAS) --- */}
      {/* Top Left Indigo Blob */}
      <div className="absolute top-[5%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-indigo-500/[0.035] blur-[80px] sm:blur-[120px] animate-blob-1" />

      {/* Middle Right Green/Teal Blob */}
      <div className="absolute top-[35%] right-[-15%] w-[350px] sm:w-[600px] h-[350px] sm:h-[600px] rounded-full bg-teal-500/[0.03] blur-[100px] sm:blur-[150px] animate-blob-2" />

      {/* Bottom Left Violet Blob */}
      <div className="absolute top-[70%] left-[-5%] w-[320px] sm:w-[550px] h-[320px] sm:h-[550px] rounded-full bg-violet-500/[0.035] blur-[90px] sm:blur-[130px] animate-blob-3" />

      {/* --- DRIFTING GLASS CARDS (SPEED UP & MORE VISIBLE) --- */}
      {/* Skewed Background Card 1 (Hero/About transition area) */}
      <div className="absolute top-[8%] left-[-10%] w-[380px] sm:w-[480px] h-[250px] sm:h-[300px] border border-white/[0.1] bg-white/[0.02] rounded-[3rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] animate-drift-1 backdrop-blur-[3px]" />

      {/* Skewed Background Card 2 (About/Projects transition area) */}
      <div className="absolute top-[26%] right-[-12%] w-[420px] sm:w-[520px] h-[300px] sm:h-[350px] border border-white/[0.09] bg-white/[0.015] rounded-[3rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.08)] animate-drift-2 backdrop-blur-[3px]" />

      {/* Skewed Background Card 3 (Projects/Experience transition area) */}
      <div className="absolute top-[48%] left-[-15%] w-[480px] sm:w-[620px] h-[280px] sm:h-[320px] border border-white/[0.08] bg-white/[0.012] rounded-[3.5rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.07)] animate-drift-3 backdrop-blur-[2px]" />

      {/* Skewed Background Card 4 (Experience/Skills transition area) */}
      <div className="absolute top-[68%] right-[-10%] w-[400px] sm:w-[500px] h-[280px] sm:h-[320px] border border-white/[0.1] bg-white/[0.02] rounded-[2.5rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] animate-drift-4 backdrop-blur-[3px]" />

      {/* Skewed Background Card 5 (Skills/Contact transition area) */}
      <div className="absolute top-[86%] left-[5%] w-[450px] sm:w-[580px] h-[320px] sm:h-[360px] border border-white/[0.08] bg-white/[0.01] rounded-[3.5rem] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] animate-drift-5 backdrop-blur-[2px]" />
      
    </div>
  );
}
