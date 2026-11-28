"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Coffee, Cake, Utensils, Sparkles } from "lucide-react";

import type { CatalogProduct } from "@/lib/types";

const categories = [
  { id: "burgers", label: "Burgers & Wings", icon: Utensils },
  { id: "specials", label: "Specials & Oven", icon: Sparkles },
  { id: "coffee", label: "Coffee (Hot & Iced)", icon: Coffee },
  { id: "wedding", label: "Wedding Cakes", icon: Cake },
] as const;

export default function MenuShowcase({ items }: { items: CatalogProduct[] }) {
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]["id"]>("burgers");
  const visibleItems = items.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="relative py-24 sm:py-32 bg-[#080d1a] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#ffb703]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                IN-HOUSE BAKERY &amp; RESTAURANT
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
              Food, Coffee &amp; <span className="italic font-light text-[#3460f0]">Wedding Cakes</span>
            </h2>
            <p className="text-slate-400 text-sm sm:text-base font-light max-w-2xl">
              Try burgers and wings, explore our oven-roasted specials, or enjoy a hot or iced coffee.
              Planning a wedding? Browse our tiered cake packages.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right flex flex-col sm:flex-row lg:flex-col items-stretch lg:items-end gap-3">
            <Link
              href="/food-and-drinks-menu"
              className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white transition-all shadow-lg shadow-[#3460f0]/30"
            >
              <Utensils className="w-4 h-4 text-[#ffb703]" />
              <span>Full Food &amp; Drinks Menu →</span>
            </Link>
            <Link
              href="/sgc-bakery"
              className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full bg-[#ffb703] hover:bg-amber-400 text-slate-950 transition-all shadow-lg shadow-amber-500/20"
            >
              <Cake className="w-4 h-4 text-slate-950" />
              <span>Full Bakery Menu →</span>
            </Link>
          </div>
        </div>

        {/* TWO PRIMARY TAGS UNDER [Food & Bakery] */}
        <div className="mb-10 p-2.5 rounded-3xl bg-gradient-to-r from-[#0c1326] via-[#101c3b] to-[#0c1326] border border-white/10 shadow-2xl">
          <div className="text-[11px] uppercase tracking-[0.2em] font-bold text-slate-400 px-3 pt-1 pb-2 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#3460f0] animate-pulse" />
            <span>Select Digital Menu Category:</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Tag 1: Food & Drinks Menu */}
            <Link
              href="/food-and-drinks-menu"
              className="group relative flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#3460f0]/15 via-white/5 to-transparent border border-[#3460f0]/40 hover:border-[#3460f0] hover:bg-[#3460f0]/20 transition-all duration-300 card-luxury-hover"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#3460f0] text-white flex items-center justify-center text-xl shadow-lg shadow-blue-500/30 group-hover:scale-110 transition-transform shrink-0">
                  🍽️
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#3460f0] transition-colors">
                      Food &amp; Drinks Menu
                    </h3>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-[#3460f0] text-white">
                      60+ Items
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Specials, grilled meats, brochettes, pizzas, burgers, mojitos &amp; coffees
                  </p>
                </div>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#3460f0] flex items-center justify-center text-white text-xs transition-colors shrink-0 ml-2">
                →
              </span>
            </Link>

            {/* Tag 2: Bakery Menu */}
            <Link
              href="/sgc-bakery"
              className="group relative flex items-center justify-between p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#ffb703]/15 via-white/5 to-transparent border border-[#ffb703]/40 hover:border-[#ffb703] hover:bg-[#ffb703]/20 transition-all duration-300 card-luxury-hover"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#ffb703] text-slate-950 flex items-center justify-center text-xl shadow-lg shadow-amber-500/30 group-hover:scale-110 transition-transform shrink-0">
                  🥖
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-[#ffb703] transition-colors">
                      Bakery Menu
                    </h3>
                    <span className="text-[10px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded-full bg-[#ffb703] text-slate-950">
                      12 Cakes
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 font-light mt-0.5">
                    Wedding cake packages and cakes for other parties
                  </p>
                </div>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover:bg-[#ffb703] group-hover:text-slate-950 flex items-center justify-center text-white text-xs transition-colors shrink-0 ml-2">
                →
              </span>
            </Link>
          </div>
        </div>

        {/* Filter Tabs for Quick Preview */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 p-1.5 rounded-2xl bg-[#0c1326] border border-white/10 mb-12 max-w-3xl">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#3460f0] text-white shadow-md shadow-[#3460f0]/30 font-semibold"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? "text-[#ffb703]" : "text-slate-400"}`} />
                <span>{cat.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-white/5 text-slate-400"
                  }`}
                >
                  {items.filter((item) => item.category === cat.id).length}
                </span>
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        {visibleItems.length === 0 && (
          <p className="text-sm text-slate-400">No items are currently available in this category.</p>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleItems.map((item) => (
            <Link
              key={item.id}
              href={`${item.kind === "bakery" ? "/sgc-bakery" : "/food-and-drinks-menu"}#item-${item.id}`}
              className="group rounded-2xl overflow-hidden bg-[#0c1326]/80 backdrop-blur-md border border-white/10 hover:border-[#3460f0]/50 transition-all duration-300 hover:translate-y-[-4px] flex flex-col justify-between"
            >
              <div className="relative h-48 w-full overflow-hidden">
                {item.img && (
                  <Image
                    src={item.img}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center group-hover:scale-105 transition-transform duration-500 brightness-90"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1326] via-transparent to-black/20" />
                <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#ffb703] border border-white/15">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-serif text-lg font-semibold text-white tracking-tight leading-snug group-hover:text-blue-200 transition-colors">
                      {item.name}
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between">
                  <span className="font-serif text-base font-bold text-[#ffb703] tracking-wide">
                    {item.portions?.length
                      ? item.portions.map(({ price }) => price.toLocaleString("en-US")).join("/")
                      : item.price.toLocaleString("en-US")} RWF
                  </span>
                  <span className="text-xs font-semibold text-[#3460f0] group-hover:text-white flex items-center gap-1 group-hover:underline">
                    <span>{item.kind === "bakery" ? "View in Bakery Menu" : "View in Food & Drinks Menu"}</span>
                    <span aria-hidden="true">→</span>
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Parent Eucalyptus & Relaxation Callout */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0c1326] via-[#101c3b] to-[#0c1326] border border-[#3460f0]/30 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center lg:text-left">
            <span className="text-xs uppercase font-bold tracking-widest text-[#ffb703]">
              Specialty House Experience
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Signature Eucalyptus Refreshment &amp; Peaceful Lounge
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl font-light">
              &quot;The eucalyptus drinks and serene parent seats are unlike any other kids center in Rwanda.&quot;
              Savor pure peace of mind while your children create core childhood memories in view.
            </p>
          </div>
          <a
            href="https://wa.me/250787157798?text=Hello!%20I%20would%20like%20to%20order%20food/cake%20from%20Spiderman%20Game%20Center."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3 rounded-full bg-[#ffb703] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-md"
          >
            WhatsApp Food Orders
          </a>
        </div>
      </div>
    </section>
  );
}
