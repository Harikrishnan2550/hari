"use client";

import * as React from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { portfolioData } from "@/data/portfolio";
import { Button } from "../ui/Button";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed left-0 right-0 z-50 flex justify-center transition-all duration-500 ease-out px-4 sm:px-6",
        isScrolled || isOpen
          ? "top-4 sm:top-6"
          : "top-0"
      )}
    >
      <div
        className={cn(
          "w-full transition-all duration-500 ease-out flex flex-col md:flex-row md:items-center justify-between",
          isScrolled || isOpen
            ? "max-w-5xl bg-[#16171a]/90 backdrop-blur-xl border border-white/[0.08] shadow-[0_25px_50px_-12px_rgba(0,0,0,0.6)] rounded-[1.8rem] md:rounded-full px-6 py-3.5 md:py-3 gap-4"
            : "max-w-6xl border-b border-white/[0.03] py-6 px-0"
        )}
      >
        {/* Top Bar Row (Logo and Toggle button) */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <a 
            href="#home" 
            className="text-2xl font-normal tracking-wide text-white"
            style={{ fontFamily: "var(--font-clucks), serif" }}
          >
            Hari<span className="text-zinc-500 font-sans font-normal text-lg">.</span>
          </a>

          {/* Mobile Navigation Toggle */}
          <button
            className="md:hidden p-2 text-zinc-400 hover:text-white transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Desktop Navigation Link Track */}
        <nav className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="relative py-1.5 px-3 rounded-full hover:bg-white/[0.03] border border-transparent hover:border-white/[0.02] text-[10px] font-semibold uppercase tracking-widest text-zinc-400 hover:text-white transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <a href="https://wa.me/918714302550" target="_blank" rel="noopener noreferrer">
            <Button size="sm" variant="primary" className="h-9 px-4 text-[11px] uppercase tracking-wider font-semibold gap-1 shadow-none rounded-full">
              Let&apos;s Talk <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </a>
        </div>

        {/* Mobile Expanded Menu Panel */}
        {isOpen && (
          <div className="md:hidden flex flex-col pt-4 border-t border-white/5 w-full animate-fade-in">
            <nav className="flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="py-2.5 px-3 rounded-xl hover:bg-white/[0.03] text-[10px] font-semibold uppercase tracking-widest text-zinc-400 hover:text-white transition-all duration-300"
                >
                  {link.label}
                </a>
              ))}
              <a href="https://wa.me/918714302550" target="_blank" rel="noopener noreferrer" className="w-full mt-3 px-3">
                <Button variant="primary" className="w-full h-10 rounded-full text-xs uppercase tracking-wider font-bold shadow-none gap-1">
                  Let&apos;s Talk <ArrowUpRight className="h-3.5 w-3.5" />
                </Button>
              </a>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
