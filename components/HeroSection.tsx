"use client";

import Image from "next/image";
import { ArrowRight, Sparkles, TreePine, PartyPopper, Coffee, Shield } from "lucide-react";

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export default function HeroSection({ onOpenBooking }: HeroSectionProps) {
  return (
    <section id="hero" className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32 bg-gradient-to-b from-[#080d1a] via-[#0b1328] to-[#080d1a]">
      {/* Venue photograph sits beneath the shading and architectural grid. */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <Image
          src="/Images/home.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[62%_center] lg:object-center"
        />
        <div className="absolute inset-0 bg-[#080d1a]/50" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a]/65 via-[#080d1a]/30 to-[#080d1a]/15" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080d1a]/35 via-transparent to-[#080d1a]/90" />
      </div>

      {/* Background ambient lighting gradients */}
      <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-[#3460f0]/20 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#ffb703]/10 blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#e63946]/10 blur-[140px] pointer-events-none" />

      {/* Subtle architectural grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Editorial Headline & Actions */}
          <div className="lg:col-span-7 space-y-6">
            {/* Top overline inspired by ARCOVA "ARCHITECTURE THAT INSPIRES" */}
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#3460f0]" />
              <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#ffb703] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#ffb703]" />
                Kigali&apos;s Ultimate Kids &amp; Family Sanctuary • Masaka
              </span>
            </div>

            {/* Editorial Headline */}
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.12]">
              Kigali’s Ultimate Destination for{" "}
              <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-amber-200">
                Kids &amp; Family Fun!
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
              Safe, engaging, and memorable entertainment for all ages in Masaka, Kigali.
              From our adrenaline-pumping <strong className="font-medium text-white">Motorcycle Racing Simulator</strong> to our
              tranquil parent lounge, handcrafted bakery pastries, and superhero birthday celebrations.
            </p>

            {/* CTA Button Row inspired by ARCOVA */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#attractions"
                className="group relative inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white font-semibold text-sm shadow-xl shadow-[#3460f0]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Explore Games</span>
                <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </a>

              <button
                onClick={onOpenBooking}
                className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-semibold text-sm border border-white/20 hover:border-[#ffb703]/60 transition-all duration-300"
              >
                <PartyPopper className="w-4 h-4 text-[#ffb703]" />
                <span>Book a Party</span>
              </button>

              <a
                href="#menu"
                className="text-xs uppercase tracking-wider text-slate-400 hover:text-white flex items-center gap-1.5 py-2 px-3 transition-colors"
              >
                <Coffee className="w-3.5 h-3.5 text-[#ffb703]" />
                <span>View Bakery Menu</span>
              </a>
            </div>

            {/* Bullet Highlights */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#3460f0]" />
                <span>Quiet Lounge for Parents</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#e63946]" />
                <span>Spiderman &amp; Mascot Meets</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#ffb703]" />
                <span>Mobile Playground Rentals</span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Visual & Feature Cards */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Outer decorative architectural frame */}
              <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#3460f0]/30 via-white/5 to-[#ffb703]/20 blur-xl opacity-70" />

              {/* Main Visual Display */}
              <div className="relative rounded-2xl overflow-hidden border border-white/15 bg-[#0e162a] shadow-2xl">
                <div className="relative h-[360px] sm:h-[420px] w-full">
                  <Image
                    src="/Images/home.png"
                    alt="Outdoor play area at Spiderman Game Center in Masaka, Kigali"
                    fill
                    sizes="(min-width: 1280px) 490px, (min-width: 1024px) 40vw, (min-width: 480px) 448px, 100vw"
                    priority
                    className="object-cover object-center filter brightness-90 contrast-105"
                  />
                  {/* Subtle dark gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-black/30" />

                  {/* Top Floating Badge */}
                  <div className="absolute top-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080d1a]/85 backdrop-blur-md border border-white/15 text-xs text-white">
                    <span className="w-2 h-2 rounded-full bg-[#e63946] animate-ping" />
                    <span className="font-semibold text-[#ffb703]">Live Experience</span>
                    <span className="text-white/40">•</span>
                    <span>Masaka, Kigali</span>
                  </div>

                  {/* Bottom Feature Card Overlaid */}
                  <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#080d1a]/90 backdrop-blur-xl border border-white/10">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-[11px] uppercase tracking-wider text-[#3460f0] font-semibold">
                          Outdoor Play
                        </span>
                        <h2 className="text-base font-serif font-bold text-white">
                          Spiderman Game Center Outdoors
                        </h2>
                        <p className="text-xs text-slate-300">
                          A place for kids to play and families to spend time together in Masaka.
                        </p>
                      </div>
                      <div className="w-10 h-10 rounded-xl bg-[#3460f0]/20 border border-[#3460f0]/40 flex items-center justify-center shrink-0">
                        <TreePine aria-hidden="true" className="w-5 h-5 text-[#3460f0]" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Accent Floating Badge for Parents */}
              <div className="hidden sm:flex absolute -bottom-6 -left-6 items-center gap-3 p-3.5 rounded-2xl bg-[#0c1326]/95 backdrop-blur-xl border border-white/15 shadow-xl">
                <div className="w-10 h-10 rounded-xl bg-[#ffb703]/20 border border-[#ffb703]/40 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#ffb703]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-white">Dedicated Parents Lounge</div>
                  <div className="text-[11px] text-slate-400">Coffee, Wi-Fi &amp; total relaxation</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
