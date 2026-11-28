"use client";

import Image from "next/image";
import { Award, CheckCircle } from "lucide-react";

export default function AboutSection({ onOpenBooking }: { onOpenBooking: () => void }) {
  const pillars = [
    {
      title: "Family Experiences in Masaka",
      desc: "Explore activities and celebration options for families, groups, and visitors in Masaka, Kigali.",
    },
    {
      title: "Uncompromising Safety & Hygiene",
      desc: "Ask our team about activity suitability, supervision, and accessibility before your visit.",
    },
    {
      title: "Complete Family Synergy",
      desc: "Children explore high-tech simulators and active soft play while parents recharge in a serene barista coffee lounge with Wi-Fi.",
    },
    {
      title: "Nationwide Mobile Playgrounds",
      desc: "Bringing turnkey amusement parks, inflatable obstacles, and live mascots directly to private compounds and school lawns.",
    },
  ];

  return (
    <section id="about" className="relative py-24 sm:py-32 bg-[#080d1a] text-white overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/3 -right-40 w-96 h-96 rounded-full bg-[#3460f0]/15 blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Visual collage */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#0c1326] min-h-[460px]">
              <Image
                src="/Images/About.jpg"
                alt="Spiderman statue and a colorful mascot at Spiderman Game Center Masaka"
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-black/30" />

              {/* Overlaid Experience Badge */}
              <div className="absolute bottom-6 left-6 right-6 p-6 rounded-2xl bg-[#0c1326]/95 backdrop-blur-xl border border-white/10 shadow-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#3460f0]/20 border border-[#3460f0]/40 flex items-center justify-center shrink-0">
                    <Award className="w-7 h-7 text-[#ffb703]" />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-widest text-[#ffb703] font-bold">
                      Masaka, Kigali
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white leading-tight">
                      A Place for Family Moments
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Masaka, Kigali’s landmark family destination
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Narrative & Quality Commitment */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#3460f0]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                ABOUT SPIDERMAN GAME CENTER LTD
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white">
              Delivering Safe, Engaging &amp;{" "}
              <span className="italic font-light text-[#3460f0]">Memorable Experiences</span>
            </h2>

            <p className="text-slate-300 text-sm sm:text-base font-light leading-relaxed">
              Spiderman Game Center Ltd in Masaka, Kigali brings together family activities and celebrations:
              creating a world-class recreational sanctuary where children play safely, families bond deeply,
              and celebrations become lifelong memories.
            </p>

            <p className="text-slate-400 text-xs sm:text-sm font-light leading-relaxed">
              Explore our entertainment and hospitality offerings:
              featuring state-of-the-art motorcycle racing simulators, an in-house artisan bakery crafting custom superhero cakes,
              a serene parent coffee haven, and mobile playground rentals serving schools and events across Rwanda.
            </p>

            {/* Core Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {pillars.map((pillar, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-[#0c1326]/60 border border-white/5 hover:border-[#3460f0]/40 transition-colors"
                >
                  <div className="flex items-center gap-2 text-[#ffb703] font-serif font-bold text-sm mb-1.5">
                    <CheckCircle className="w-4 h-4 text-[#3460f0]" />
                    <span>{pillar.title}</span>
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Action Row */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={onOpenBooking}
                className="px-6 py-3.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white text-xs uppercase font-bold tracking-wider transition-all shadow-lg shadow-[#3460f0]/25"
              >
                Plan a Visit to Masaka
              </button>
              <a
                href="tel:+250789754718"
                className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-white text-xs uppercase font-bold tracking-wider transition-all"
              >
                Call Front Desk (+250 789 754 718)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
