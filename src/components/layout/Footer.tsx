import * as React from "react";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 bg-[#121316] py-10 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Copyright */}
        <div className="text-center sm:text-left">
          <p className="text-xs text-zinc-500 font-semibold tracking-wider uppercase">
            &copy; {currentYear} {portfolioData.name}. All rights reserved.
          </p>
        </div>

        {/* Right: Socials Row */}
        <div className="flex items-center gap-6">
          <span className="text-[10px] font-bold tracking-[0.2em] text-zinc-500 uppercase">
            Let&apos;s Connect
          </span>
          <div className="flex items-center gap-4">
            <a
              href={portfolioData.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-4.5 w-4.5" />
            </a>
            <a
              href={portfolioData.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors duration-300"
              aria-label="GitHub"
            >
              <Github className="h-4.5 w-4.5" />
            </a>

            <a
              href="https://wa.me/918714302550"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-white transition-colors duration-300"
              aria-label="WhatsApp"
            >
              <Phone className="h-4.5 w-4.5" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
