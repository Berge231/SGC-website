"use client";

import Image from "next/image";
import { ArrowUpRight, Bike, Cake, ShieldCheck, Users, Sparkles, MapPin } from "lucide-react";

interface FeaturedAttractionsProps {
  onOpenBooking: () => void;
}

export default function FeaturedAttractions({ onOpenBooking }: FeaturedAttractionsProps) {

  const attractions = [
    {
      id: 1,
      title: "High-Tech Motorcycle Racing Simulator",
      category: "Arcade & Simulators",
      location: "Main Gaming Arena • Masaka",
      description:
        "Feel the real-time thrill of competitive motorcycle racing with precision handlebars, responsive throttle control, and dual synchronized HD monitors.",
      image: "/Images/High-Tech Motorcycle Racing Simulator.png",
      tag: "Popular Hit",
      badgeColor: "bg-[#3460f0] text-white",
      icon: Bike,
    },
    {
      id: 2,
      title: "Artisan In-House Bakery & Specialty Coffee",
      category: "Bakery & Restaurant",
      location: "Ground Floor Dining Lounge",
      description:
        "Bespoke themed birthday cakes, warm butter croissants, French toast, and handcrafted barista coffees while kids play safely.",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
      tag: "Fresh Daily",
      badgeColor: "bg-[#ffb703] text-slate-950",
      icon: Cake,
    },
    {
      id: 3,
      title: "Secure Soft Play Sanctuary",
      category: "Early Years & Kids Zone",
      location: "Cushioned Adventure Realm",
      description:
        "Multi-tier padded labyrinths, spiral slides, safe ball pools, and toddler obstacle modules sanitized round-the-clock.",
      image: "/Images/Secure Soft Play Sanctuary.jpg",
      tag: "100% Supervised",
      badgeColor: "bg-emerald-600 text-white",
      icon: ShieldCheck,
    },
    {
      id: 4,
      title: "Live Superhero Meet & Greets",
      category: "Characters & Entertainment",
      location: "Main Stage & Party Suites",
      description:
        "High-energy interactive appearances from Spiderman, beloved mascots, and professional entertainer clowns for birthdays & weekends.",
      image: "/Images/live-superhero-meet-and-greets.webp",
      tag: "Signature Mascot",
      badgeColor: "bg-[#e63946] text-white",
      icon: Users,
    },
    {
      id: 5,
      title: "Mobile Playground Solutions",
      category: "Outdoor & External Events",
      location: "Anywhere in Kigali & Rwanda",
      description:
        "We bring the fun to your school, church, backyard, or corporate gala with mobile bouncy castles, game booths, and trained animators.",
      image: "/Images/Mobile Playground Solutions.jpg",
      tag: "Full On-Site Setup",
      badgeColor: "bg-[#080d1a] text-white",
      icon: Sparkles,
    },
  ];

  return (
    <section id="attractions" className="relative py-24 sm:py-32 bg-[#fafbfe] text-[#0f172a]">
      {/* Subtle architectural hairline accents */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row - exact ARCOVA rhythm */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#3460f0]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#3460f0]">
                FEATURED ATTRACTIONS
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight">
              Spaces That Define <span className="italic font-light text-[#3460f0]">Joy &amp; Wonder</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-light max-w-2xl">
              Engineered for absolute safety and boundless excitement in Masaka, Kigali.
              Explore our hand-curated zones tailored for infants, energetic children, and relaxed parents.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-5 py-3 rounded-full border border-slate-300 hover:border-[#3460f0] text-slate-800 hover:text-[#3460f0] bg-white transition-all shadow-sm"
            >
              <span>Book Attraction Pass</span>
              <ArrowUpRight className="w-4 h-4 text-[#3460f0]" />
            </button>
          </div>
        </div>

        {/* Asymmetrical Grid matching ARCOVA "Featured Projects" visual layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Main Large Showcase Card (Occupies 7 cols on desktop) */}
          <div className="md:col-span-7 group relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-900 min-h-[420px] flex flex-col justify-end p-6 sm:p-8 card-luxury-hover">
            <Image
              src={attractions[0].image}
              alt={attractions[0].title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            {/* Content overlay */}
            <div className="relative z-10 space-y-3">
              <div className="flex items-center justify-between">
                <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${attractions[0].badgeColor}`}>
                  {attractions[0].tag}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-300 font-medium bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                  <MapPin className="w-3 h-3 text-[#ffb703]" />
                  {attractions[0].location}
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                {attractions[0].title}
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed max-w-lg">
                {attractions[0].description}
              </p>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-[#ffb703] font-semibold">
                  Ages 5+ to Adult Drivers
                </span>
                <button
                  onClick={onOpenBooking}
                  className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#3460f0] transition-colors"
                  aria-label="View details"
                >
                  <ArrowUpRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: 2 Stacked Cards (Occupies 5 cols on desktop) */}
          <div className="md:col-span-5 flex flex-col gap-6">
            {/* Card 2: Bakery */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 min-h-[200px] flex-1 flex flex-col justify-end p-6 card-luxury-hover">
              <Image
                src={attractions[1].image}
                alt={attractions[1].title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${attractions[1].badgeColor}`}>
                    {attractions[1].tag}
                  </span>
                  <span className="text-[11px] text-slate-300">Open Daily</span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-white">
                  {attractions[1].title}
                </h4>
                <p className="text-xs text-slate-300 font-light line-clamp-2">
                  {attractions[1].description}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <a href="#menu" className="text-xs text-[#ffb703] font-medium hover:underline">
                    Browse Fresh Menu →
                  </a>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Card 3: Soft Play */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 min-h-[200px] flex-1 flex flex-col justify-end p-6 card-luxury-hover">
              <Image
                src={attractions[2].image}
                alt={attractions[2].title}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${attractions[2].badgeColor}`}>
                    {attractions[2].tag}
                  </span>
                  <span className="text-[11px] text-slate-300">Sanitized Daily</span>
                </div>
                <h4 className="font-serif text-xl font-semibold text-white">
                  {attractions[2].title}
                </h4>
                <p className="text-xs text-slate-300 font-light line-clamp-2">
                  {attractions[2].description}
                </p>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-emerald-400 font-medium">Safe Padded Equipment</span>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 2 Wide Complementary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          {/* Card 4: Superhero Meets */}
          <div className="group relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 min-h-[240px] flex flex-col justify-end p-6 sm:p-7 card-luxury-hover">
            <Image
              src={attractions[3].image}
              alt={attractions[3].title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="relative z-10 space-y-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${attractions[3].badgeColor}`}>
                {attractions[3].tag}
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                {attractions[3].title}
              </h4>
              <p className="text-xs text-slate-300 font-light max-w-md">
                {attractions[3].description}
              </p>
              <div className="pt-1 flex items-center justify-between">
                <span className="text-xs text-[#ffb703] font-medium">Spiderman &amp; Mascots</span>
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>

          {/* Card 5: Mobile Playgrounds */}
          <div className="group relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 min-h-[240px] flex flex-col justify-end p-6 sm:p-7 card-luxury-hover">
            <Image
              src={attractions[4].image}
              alt={attractions[4].title}
              fill
              className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-85"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

            <div className="relative z-10 space-y-2">
              <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${attractions[4].badgeColor}`}>
                {attractions[4].tag}
              </span>
              <h4 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                {attractions[4].title}
              </h4>
              <p className="text-xs text-slate-300 font-light max-w-md">
                {attractions[4].description}
              </p>
              <div className="pt-1 flex items-center justify-between">
                <a
                  href="#contact"
                  className="text-xs text-[#3460f0] font-medium hover:underline flex items-center gap-1"
                >
                  Request Mobile Rental Quote →
                </a>
                <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
