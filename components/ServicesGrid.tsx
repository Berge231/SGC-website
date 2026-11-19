"use client";

import { Gamepad2, Cake, ShieldCheck, PartyPopper, Truck, ArrowRight } from "lucide-react";

interface ServicesGridProps {
  onOpenBooking: () => void;
}

export default function ServicesGrid({ onOpenBooking }: ServicesGridProps) {
  const services = [
    {
      icon: Gamepad2,
      title: "Amusement & Arcade",
      subtitle: "High-Tech Racing & Games",
      description:
        "Adrenaline-pumping motorcycle racing simulators, interactive coin-op units, and immersive multiplayer consoles.",
      badge: "Tech Driven",
      accentBorder: "group-hover:border-[#3460f0]",
      accentBg: "group-hover:bg-[#3460f0]/10",
      iconColor: "text-[#3460f0]",
    },
    {
      icon: Cake,
      title: "Bakery & Restaurant",
      subtitle: "Artisan Dining & Coffee",
      description:
        "Custom superhero birthday cakes, French toast breakfast, Italian pizzas, gelato, and barista espresso blends.",
      badge: "In-House Chefs",
      accentBorder: "group-hover:border-[#ffb703]",
      accentBg: "group-hover:bg-[#ffb703]/10",
      iconColor: "text-[#ffb703]",
    },
    {
      icon: ShieldCheck,
      title: "Soft Play Sanctuary",
      subtitle: "Supervised Early Years",
      description:
        "Cushioned multi-tier labyrinths, ball pits, sensory slides, and safe crawling areas with strict hygiene protocols.",
      badge: "Soft Play",
      accentBorder: "group-hover:border-emerald-400",
      accentBg: "group-hover:bg-emerald-400/10",
      iconColor: "text-emerald-400",
    },
    {
      icon: PartyPopper,
      title: "Parties & Celebrations",
      subtitle: "VIP Birthday Packages",
      description:
        "Turnkey private event suites, themed superhero decor, custom cakes, live Spiderman host, and memorable moments.",
      badge: "All-Inclusive",
      accentBorder: "group-hover:border-[#e63946]",
      accentBg: "group-hover:bg-[#e63946]/10",
      iconColor: "text-[#e63946]",
    },
    {
      icon: Truck,
      title: "Mobile Playgrounds",
      subtitle: "Off-Site Event Rentals",
      description:
        "Full delivery, setup, and supervision of bouncy castles, soft play kits, and mascots for schools and private venues.",
      badge: "Rwanda-Wide",
      accentBorder: "group-hover:border-[#3460f0]",
      accentBg: "group-hover:bg-[#3460f0]/10",
      iconColor: "text-[#3460f0]",
    },
  ];

  return (
    <section id="services" className="relative py-24 sm:py-32 bg-[#080d1a] text-white overflow-hidden">
      {/* Subtle backdrop glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#3460f0]/10 blur-[180px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row - exact ARCOVA rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#ffb703]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                OUR CORE DISCIPLINES
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
              End-to-End <span className="italic font-light text-[#3460f0]">Recreation Solutions</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-light max-w-2xl">
              From individual arcade tokens and calm parent coffee breaks to grand school retreats
              and off-site mobile carnival rentals across Kigali.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded-full bg-white/5 hover:bg-[#3460f0] border border-white/15 hover:border-[#3460f0] text-white transition-all duration-300"
            >
              <span>Explore Packages</span>
              <ArrowRight className="w-4 h-4 text-[#ffb703]" />
            </button>
          </div>
        </div>

        {/* 5 Vertical Luxury Cards - exact ARCOVA 5-column layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
          {services.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`group relative rounded-2xl p-6 bg-[#0c1326]/70 backdrop-blur-md border border-white/10 ${item.accentBorder} transition-all duration-300 hover:translate-y-[-6px] flex flex-col justify-between min-h-[320px]`}
              >
                <div>
                  {/* Subtle index number */}
                  <div className="flex items-center justify-between mb-8">
                    <div
                      className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 ${item.accentBg} flex items-center justify-center transition-colors`}
                    >
                      <Icon className={`w-6 h-6 ${item.iconColor}`} />
                    </div>
                    <span className="text-xs font-mono text-slate-500 font-medium">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-serif text-lg font-semibold text-white tracking-tight group-hover:text-blue-200 transition-colors">
                    {item.title}
                  </h3>
                  <div className="text-[11px] uppercase tracking-wider text-[#ffb703] font-medium mt-1 mb-3">
                    {item.subtitle}
                  </div>

                  {/* Description */}
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Bottom Card Action */}
                <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 text-slate-300">
                    {item.badge}
                  </span>
                  <button
                    onClick={onOpenBooking}
                    className="w-7 h-7 rounded-full bg-white/5 group-hover:bg-[#3460f0] flex items-center justify-center text-white text-xs transition-colors"
                    aria-label="Learn more"
                  >
                    →
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
