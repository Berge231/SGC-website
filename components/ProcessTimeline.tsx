"use client";

import { ArrowRight, CheckCircle2 } from "lucide-react";

interface ProcessTimelineProps {
  onOpenBooking: () => void;
}

export default function ProcessTimeline({ onOpenBooking }: ProcessTimelineProps) {
  const steps = [
    {
      step: "01",
      title: "Welcome & Arrive",
      subtitle: "Effortless Check-In",
      description:
        "Warm greeting at our Masaka facility (Plus Code: 2642+FQ), secure check-in, and instant wristband issuance.",
    },
    {
      step: "02",
      title: "Play & Thrill",
      subtitle: "Unlimited Excitement",
      description:
        "Explore motorcycle racing simulators, interactive arcades, and soft play areas with friendly staff.",
    },
    {
      step: "03",
      title: "Savor & Recharge",
      subtitle: "Artisan Bakery & Café",
      description:
        "Parents unwind in the quiet coffee lounge while kids savor wood-fired pizzas, French toast, and fresh juices.",
    },
    {
      step: "04",
      title: "Celebrate VIP",
      subtitle: "Spiderman & Mascots",
      description:
        "Themed birthday suites, live superhero character appearances, customized cake ceremony, and photo keepsakes.",
    },
    {
      step: "05",
      title: "Mobile & Beyond",
      subtitle: "Rwanda-Wide Rental",
      description:
        "Extend the fun beyond our center with full off-site mobile bouncy castles, game booths, and festival animators.",
    },
  ];

  return (
    <section id="process" className="relative py-24 sm:py-32 bg-[#fafbfe] text-[#0f172a] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row - exact ARCOVA rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#3460f0]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#3460f0]">
                OUR GUEST EXPERIENCE
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight">
              A Seamless Journey <span className="italic font-light text-[#3460f0]">From Arrival to Wonder</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-light max-w-2xl">
              Every visit is choreographed for frictionless enjoyment, peak safety,
              and genuine relaxation for parents and young adventurers alike.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#3460f0] text-slate-800 hover:text-[#3460f0] bg-white transition-all shadow-sm"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4 text-[#3460f0]" />
            </button>
          </div>
        </div>

        {/* 5-Step Process Timeline matching ARCOVA "Our Process" horizontal flow */}
        <div className="relative">
          {/* Subtle horizontal connecting dashed line on desktop */}
          <div className="hidden lg:block absolute top-7 left-12 right-12 h-[2px] border-t-2 border-dashed border-slate-200 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 relative z-10">
            {steps.map((item, idx) => (
              <div key={idx} className="group flex flex-col items-start lg:items-center lg:text-center">
                {/* Numbered circular badge matching ARCOVA badge */}
                <div className="relative mb-6">
                  <div className="w-14 h-14 rounded-full bg-white border-2 border-slate-200 group-hover:border-[#3460f0] group-hover:bg-[#3460f0] shadow-md flex items-center justify-center transition-all duration-300">
                    <span className="font-serif text-base font-bold text-slate-800 group-hover:text-white transition-colors">
                      {item.step}
                    </span>
                  </div>
                  {/* Subtle outer pulse dot */}
                  <span className="hidden group-hover:block absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#ffb703] animate-ping" />
                </div>

                {/* Step Content */}
                <h3 className="font-serif text-lg font-semibold text-slate-900 tracking-tight group-hover:text-[#3460f0] transition-colors">
                  {item.title}
                </h3>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-[#e63946] mb-2">
                  {item.subtitle}
                </span>
                <p className="text-xs text-slate-600 font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight Banner under Process */}
        <div className="mt-16 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-blue-50 via-indigo-50 to-amber-50 border border-blue-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#3460f0] flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-500/20">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-serif text-base sm:text-lg font-bold text-slate-900">
                Time to Unwind Together
              </h4>
              <p className="text-xs text-slate-600">
                Supervised play areas allow parents to enjoy high-speed Wi-Fi, specialty coffee, and quiet time.
              </p>
            </div>
          </div>
          <button
            onClick={onOpenBooking}
            className="shrink-0 px-5 py-2.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white text-xs font-semibold tracking-wide transition-all shadow-md shadow-blue-500/20"
          >
            Reserve Family Pass
          </button>
        </div>
      </div>
    </section>
  );
}
