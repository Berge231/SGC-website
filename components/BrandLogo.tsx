"use client";

import Link from "next/link";

interface BrandLogoProps {
  className?: string;
  light?: boolean;
}

export default function BrandLogo({ className = "", light = false }: BrandLogoProps) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      {/* Sleek Architectural Superhero Emblem */}
      <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#0c1326] via-[#101c3b] to-[#1a2b56] border border-[#3460f0]/40 shadow-lg group-hover:border-[#ffb703] transition-all duration-300">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7 transform group-hover:scale-105 transition-transform duration-300"
        >
          {/* Architectural spider-crest geometry */}
          <path
            d="M24 4L38 12V24C38 32 28 42 24 44C20 42 10 32 10 24V12L24 4Z"
            stroke="#3460f0"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Inner web lines */}
          <path
            d="M24 10V38M14 18L34 30M34 18L14 30M16 24H32"
            stroke="#ffb703"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.85"
          />
          {/* Center heart/diamond core in superhero red */}
          <polygon
            points="24,19 28,24 24,29 20,24"
            fill="#e63946"
            className="filter drop-shadow-[0_0_4px_rgba(230,57,70,0.8)]"
          />
        </svg>
        {/* Subtle corner highlight */}
        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#ffb703] animate-pulse" />
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-serif tracking-widest text-lg font-bold leading-none ${
              light ? "text-slate-900" : "text-white"
            }`}
          >
            SPIDERMAN
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#3460f0]/20 text-[#3460f0] border border-[#3460f0]/30">
            LTD
          </span>
        </div>
        <span className="text-[10px] tracking-[0.22em] uppercase font-medium text-slate-400 mt-1">
          Game Center • Kigali
        </span>
      </div>
    </Link>
  );
}
