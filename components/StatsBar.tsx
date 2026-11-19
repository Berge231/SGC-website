"use client";

import { Award, Star, Users, ShieldCheck } from "lucide-react";

export default function StatsBar() {
  const stats = [
    {
      icon: Award,
      metric: "Play",
      label: "Family Activities",
      sublabel: "Explore our attractions",
      accent: "text-[#ffb703]",
      bgAccent: "bg-[#ffb703]/10",
      borderAccent: "border-[#ffb703]/30",
    },
    {
      icon: Star,
      metric: "Dine",
      label: "Food & Drinks",
      sublabel: "Choose from our menu",
      accent: "text-[#3460f0]",
      bgAccent: "bg-[#3460f0]/10",
      borderAccent: "border-[#3460f0]/30",
    },
    {
      icon: Users,
      metric: "Cake",
      label: "Wedding & Party Cakes",
      sublabel: "Made for your occasion",
      accent: "text-[#e63946]",
      bgAccent: "bg-[#e63946]/10",
      borderAccent: "border-[#e63946]/30",
    },
    {
      icon: ShieldCheck,
      metric: "Stay",
      label: "Apartment Requests",
      sublabel: "Plan a visit to Masaka",
      accent: "text-emerald-400",
      bgAccent: "bg-emerald-400/10",
      borderAccent: "border-emerald-400/30",
    },
  ];

  return (
    <div className="relative z-20 max-w-6xl mx-auto px-4 -mt-16 sm:-mt-20">
      <div className="rounded-3xl bg-[#0c1326]/90 backdrop-blur-2xl border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] p-5 sm:p-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className={`flex items-center gap-4 ${
                  idx > 0 ? "pt-4 sm:pt-0 sm:pl-6" : ""
                } group hover:translate-y-[-2px] transition-transform`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl ${item.bgAccent} border ${item.borderAccent} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                >
                  <Icon className={`w-6 h-6 ${item.accent}`} />
                </div>
                <div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {item.metric}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-200 leading-tight">
                    {item.label}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-light">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
