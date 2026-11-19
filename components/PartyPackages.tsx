"use client";

import Image from "next/image";
import {useEffect, useState} from "react";
import {defaultPackages, defaultEvents} from "@/data/homeEvents";
import { PartyPopper, Check, Sparkles, Calendar, ArrowRight } from "lucide-react";

interface PartyPackagesProps {
  onOpenBooking: () => void;
}

export default function PartyPackages({ onOpenBooking }: PartyPackagesProps) {
  const [content, setContent] = useState({packages: defaultPackages, events: defaultEvents, admin: false});
  useEffect(() => {
    fetch("/api/home-events").then(response => response.ok ? response.json() : Promise.reject()).then(setContent).catch(() => {});
  }, []);
  const {packages, events: seasonalEvents} = content;

  return (
    <section id="events" className="relative py-24 sm:py-32 bg-[#fafbfe] text-[#0f172a] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {content.admin && <a href="/admin/events" className="inline-block mb-6 text-[#3460f0] font-semibold underline">Manage parties &amp; seasonal events</a>}
        {/* Section Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#e63946]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#e63946]">
                PARTIES &amp; CELEBRATIONS
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight">
              Bespoke Parties &amp; <span className="italic font-light text-[#3460f0]">Seasonal Festivals</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-light max-w-2xl">
              Turn milestones into legendary moments. From intimate family gatherings
              to large-scale school excursions and grand holiday galas in Masaka, Kigali.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={onOpenBooking}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white transition-all shadow-md shadow-[#3460f0]/25"
            >
              <PartyPopper className="w-4 h-4 text-[#ffb703]" />
              <span>Inquire Custom Date</span>
            </button>
          </div>
        </div>

        {/* 3 Package Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {packages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between ${
                pkg.featured
                  ? "bg-[#0c1326] text-white shadow-2xl border-2 border-[#3460f0] scale-100 lg:-translate-y-4"
                  : "bg-white text-slate-900 border border-slate-200 shadow-lg hover:shadow-xl"
              }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#3460f0] to-[#e63946] text-white text-[11px] font-bold uppercase tracking-wider shadow-md">
                  ★ Recommended By Kigali Parents ★
                </div>
              )}

              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full ${pkg.badgeBg}`}>
                    {pkg.badge}
                  </span>
                  <Sparkles className={`w-5 h-5 ${pkg.featured ? "text-[#ffb703]" : "text-[#3460f0]"}`} />
                </div>

                <h3 className={`font-serif text-2xl font-bold tracking-tight ${pkg.featured ? "text-white" : "text-slate-900"}`}>
                  {pkg.name}
                </h3>
                <p className={`text-xs mt-1 mb-6 font-light ${pkg.featured ? "text-slate-300" : "text-slate-500"}`}>
                  {pkg.subtitle}
                </p>

                <div className="mb-8 pb-6 border-b border-slate-200/40">
                  <span className="text-xs uppercase tracking-wider text-slate-400 block mb-1">
                    Starting from
                  </span>
                  <span className={`font-serif text-3xl sm:text-4xl font-extrabold tracking-tight ${pkg.featured ? "text-[#ffb703]" : "text-[#3460f0]"}`}>
                    {pkg.price}
                  </span>
                </div>

                <div className="space-y-3.5 mb-8">
                  {pkg.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-3">
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          pkg.featured
                            ? "bg-[#3460f0]/20 text-[#3460f0]"
                            : "bg-blue-50 text-[#3460f0]"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span className={`text-xs leading-relaxed ${pkg.featured ? "text-slate-200" : "text-slate-700"}`}>
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={onOpenBooking}
                className={`w-full py-3.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  pkg.featured
                    ? "bg-[#3460f0] hover:bg-[#284ecc] text-white shadow-lg shadow-[#3460f0]/40"
                    : "bg-slate-900 hover:bg-[#3460f0] text-white"
                }`}
              >
                Select Package &amp; Book
              </button>
            </div>
          ))}
        </div>

        {/* Seasonal Programs & Insights matching ARCOVA "Insights" section layout */}
        <div className="pt-8 border-t border-slate-200/80">
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#3460f0]">
                SEASONAL CALENDAR
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-slate-900 mt-1">
                Special Events &amp; School Holidays
              </h3>
            </div>
            <a
              href="https://wa.me/250789754718?text=Hello!%20Please%20send%20me%20the%20seasonal%20events%20calendar."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-wider text-[#3460f0] font-bold hover:underline hidden sm:inline-flex items-center gap-1"
            >
              <span>Download Seasonal Schedule</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {seasonalEvents.map((evt, idx) => (
              <div
                key={idx}
                className="group rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                  <Image
                    src={evt.image}
                    alt={evt.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain"
                  />
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="inline-block mb-3 px-3 py-1 rounded-full bg-slate-950 text-[10px] font-bold uppercase tracking-wider text-[#ffb703]">
                      {evt.tag}
                    </span>
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#e63946] mb-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{evt.date}</span>
                    </div>
                    <h4 className="font-serif text-lg font-bold text-slate-900 group-hover:text-[#3460f0] transition-colors">
                      {evt.title}
                    </h4>
                    <p className="text-xs text-slate-600 font-light mt-2 leading-relaxed">
                      {evt.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={onOpenBooking}
                      className="text-xs font-bold text-[#3460f0] group-hover:text-[#284ecc] flex items-center gap-1"
                    >
                      <span>Inquire Tickets &amp; Slots</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
