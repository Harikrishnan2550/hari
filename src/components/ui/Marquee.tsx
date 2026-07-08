"use client";

import React from "react";

export function Marquee() {
  const items = [
    "MERN STACK",
    "NEXT.JS",
    "REACT",
    "TYPESCRIPT",
    "NODE.JS",
    "EXPRESS",
    "MONGODB",
    "REST APIS",
    "VPS DEPLOYMENT"
  ];

  // Repeat items list to make sure marquee flows seamlessly without blank spaces
  const repeatedItems = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full bg-[#18191b]/20 border-y border-white/5 py-4 overflow-hidden select-none whitespace-nowrap flex relative z-10">
      {/* Fade effects on left and right edges */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#121316] to-transparent z-20 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#121316] to-transparent z-20 pointer-events-none" />

      {/* Marquee Track */}
      <div className="animate-marquee flex items-center gap-12 whitespace-nowrap">
        {repeatedItems.map((item, idx) => (
          <span
            key={idx}
            className="flex items-center gap-12 text-white font-normal text-2xl sm:text-3xl heading-display tracking-wider uppercase"
          >
            <span>{item}</span>
            <span className="text-zinc-600 text-sm font-sans tracking-normal select-none">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
