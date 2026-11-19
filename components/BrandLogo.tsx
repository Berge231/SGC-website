"use client";

import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  light?: boolean;
}

export default function BrandLogo({ className = "", light = false }: BrandLogoProps) {
  return (
    <Link href="/" className={`group flex items-center gap-3 ${className}`}>
      <Image src="/Images/sgc_logo.png" alt="Spiderman Game Center logo" width={64} height={64} className="h-14 w-14 shrink-0 object-contain" />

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
