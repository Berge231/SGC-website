"use client";

import { useState } from "react";
import Image from "next/image";
import ApartmentsNavbar from "@/components/ApartmentsNavbar";
import ApartmentsFooter from "@/components/ApartmentsFooter";
import ApartmentBookingModal from "@/components/ApartmentBookingModal";
import FloatingActions from "@/components/FloatingActions";
import {
  Building,
  ShieldCheck,
  Star,
  Wifi,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  Utensils,
  Gamepad2,
  Coffee,
  Lock,
  MessageCircle } from "lucide-react";

export default function ApartmentsPage() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedUnit, setSelectedUnit] = useState<string>("Executive Studio Suite");

  const openBookingForUnit = (unitName: string) => {
    setSelectedUnit(unitName);
    setBookingModalOpen(true);
  };

  // Section 3: Trust Stats Bar
  const stats = [
    {
      metric: "10+",
      label: "Years of Hospitality Experience",
      sublabel: "Backed by Spiderman Game Center Ltd",
      color: "text-[#ffb703]",
      border: "border-[#ffb703]/30",
      bg: "bg-[#ffb703]/10",
      icon: Building,
    },
    {
      metric: "100%",
      label: "Fully Furnished Units",
      sublabel: "Modern Kitchen, WiFi, Lounge",
      color: "text-[#3460f0]",
      border: "border-[#3460f0]/30",
      bg: "bg-[#3460f0]/10",
      icon: Sparkles,
    },
    {
      metric: "24/7",
      label: "Secure Access & Parking",
      sublabel: "Gated Compound & Concierge",
      color: "text-emerald-400",
      border: "border-emerald-400/30",
      bg: "bg-emerald-400/10",
      icon: ShieldCheck,
    },
    {
      metric: "4.0 ★",
      label: "Top-Rated Masaka Location",
      sublabel: "Plus Code: 2642+FQ Kigali",
      color: "text-[#e63946]",
      border: "border-[#e63946]/30",
      bg: "bg-[#e63946]/10",
      icon: Star,
    },
  ];

  // Section 4: Featured Units & Apartment Layouts
  const units = [
    {
      id: "studio",
      name: "Executive Studio Suite",
      tagline: "Ideal for short stays, business travelers, and couples.",
      specs: ["King Bed", "High-Speed WiFi", "Ensuite Bath", "Kitchenette"],
      rate: "From $55 / Night",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80",
      badge: "Popular Executive",
      badgeBg: "bg-[#3460f0] text-white",
    },
    {
      id: "family",
      name: "Family Suite - 2 Bedroom",
      tagline: "Spacious living area, modern kitchen, and full access to on-site family entertainment.",
      specs: ["2 King/Twin Beds", "Full Kitchen", "Living Lounge", "Direct Play Area Access"],
      rate: "From $95 / Night",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=80",
      badge: "Family Recommended",
      badgeBg: "bg-[#ffb703] text-slate-950 font-bold",
    },
    {
      id: "penthouse",
      name: "Deluxe Penthouse Suite",
      tagline: "Panoramic views of Kigali, premium interiors, and private balcony seating.",
      specs: ["Master Suite", "Panoramic Balcony", "Smart Entertainment", "Designer Dining"],
      rate: "From $140 / Night",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80",
      badge: "Luxury Penthouse",
      badgeBg: "bg-[#e63946] text-white",
    },
    {
      id: "residence",
      name: "Long-Term Serviced Residence",
      tagline: "Fully serviced extended-stay apartment options with custom laundry and housekeeping.",
      specs: ["Flexible 1-12 Months", "Housekeeping Included", "Washer/Dryer", "Dedicated Parking"],
      rate: "Special Monthly Rates",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=80",
      badge: "Extended Stay",
      badgeBg: "bg-[#0c1326] text-white border border-white/20",
    },
  ];

  // Section 5: End-to-End Amenities & Services (5 Vertical Cards)
  const amenities = [
    {
      id: "dining",
      icon: Utensils,
      title: "On-Site Dining & Bakery",
      desc: "Direct access to the in-house restaurant, specialty coffee shop, fresh SGC bakery, and daily hot breakfast items.",
      badge: "In-House Chefs",
      accent: "group-hover:border-[#ffb703]",
      iconColor: "text-[#ffb703]",
    },
    {
      id: "entertainment",
      icon: Gamepad2,
      title: "Family Entertainment",
      desc: "Step right out to Spiderman Game Center’s indoor playground, high-tech motorcycle simulator, and kids' activities.",
      badge: "Zero Commute",
      accent: "group-hover:border-[#3460f0]",
      iconColor: "text-[#3460f0]",
    },
    {
      id: "connectivity",
      icon: Wifi,
      title: "High-Speed Connectivity",
      desc: "Dedicated high-speed fiber Wi-Fi network tailored for remote business work, video calls, and seamless 4K streaming.",
      badge: "Gigabit Fiber",
      accent: "group-hover:border-blue-400",
      iconColor: "text-blue-400",
    },
    {
      id: "lounge",
      icon: Coffee,
      title: "Parents Lounge & Peace",
      desc: "Dedicated quiet spaces to relax with freshly brewed coffee, natural juices, and snacks while children play safely.",
      badge: "Quiet Haven",
      accent: "group-hover:border-[#e63946]",
      iconColor: "text-[#e63946]",
    },
    {
      id: "security",
      icon: Lock,
      title: "Security & Concierge",
      desc: "24/7 gated security, private enclosed parking, daily housekeeping, and instant WhatsApp concierge service.",
      badge: "24/7 Protected",
      accent: "group-hover:border-emerald-400",
      iconColor: "text-emerald-400",
    },
  ];

  // Section 6: How Your Stay Works (01 to 05 Process Timeline)
  const steps = [
    {
      step: "01",
      title: "Explore & Select",
      desc: "Browse available ELITE Apartment suites and choose your ideal stay dates in Masaka, Kigali.",
    },
    {
      step: "02",
      title: "Connect on WhatsApp",
      desc: "Tap the direct WhatsApp button (+250 787 157 798) to initiate direct booking with our team.",
    },
    {
      step: "03",
      title: "Confirm Reservation",
      desc: "Receive instant check-in details, transparent pricing options, and optional food/play add-ons.",
    },
    {
      step: "04",
      title: "Arrive & Check-In",
      desc: "Enjoy seamless key delivery and security check-in at our Masaka facility (Plus Code: 2642+FQ Kigali).",
    },
    {
      step: "05",
      title: "Relax & Enjoy",
      desc: "Experience luxury apartment living with complete access to on-site dining, bakery, and games.",
    },
  ];

  // Section 7: Guest Insights & Experience
  const insights = [
    {
      title: "Family-Friendly Stays: Why ELITE Apartments is Kigali's Top Family Accommodation",
      desc: "Discover how combining luxury serviced residences with an on-site amusement center creates the ultimate stress-free holiday for parents.",
      tag: "Family Travel",
      date: "Spring 2026",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "The Ultimate Weekend Guide: Play, Relax & Stay in Masaka, Kigali",
      desc: "From high-tech motorcycle racing to poolside relaxation and peaceful hillside evening views just outside the hustle of central Kigali.",
      tag: "Weekend Getaway",
      date: "Local Guide",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=700&q=80",
    },
    {
      title: "In-House Dining Highlights: From Freshly Baked Pastries to Gourmet Coffee",
      desc: "Guests at ELITE Apartments wake up to artisanal croissants, stone-baked pizzas, and pure Rwandan specialty coffee delivered to their door.",
      tag: "Culinary Comfort",
      date: "SGC Bakery",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=700&q=80",
    },
  ];

  return (
    <main className="min-h-screen flex flex-col bg-[#080d1a] text-slate-100 selection:bg-[#3460f0] selection:text-white relative">
      {/* Top Navigation */}
      <ApartmentsNavbar onOpenBooking={() => setBookingModalOpen(true)} />

      {/* 2. Hero Banner Section */}
      <section
        id="hero"
        className="relative min-h-[90vh] flex flex-col justify-center overflow-hidden pt-12 pb-24 lg:pt-16 lg:pb-32 bg-gradient-to-b from-[#080d1a] via-[#0b1328] to-[#080d1a]"
      >
        {/* Apartment photograph beneath dark overlays and the square grid. */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <Image
            src="/Images/appartment home.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#080d1a]/50" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#080d1a]/65 via-[#080d1a]/30 to-[#080d1a]/15" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080d1a]/35 via-transparent to-[#080d1a]/90" />
        </div>

        {/* Ambient lighting glows */}
        <div className="absolute top-1/4 -left-48 w-96 h-96 rounded-full bg-[#3460f0]/20 blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 right-0 w-96 h-96 rounded-full bg-[#ffb703]/10 blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-[#e63946]/10 blur-[140px] pointer-events-none" />

        {/* Architectural subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left Headline & Action Column */}
            <div className="lg:col-span-7 space-y-6">
              {/* Category Tag matching spec */}
              <div className="flex items-center gap-3">
                <span className="w-8 h-[2px] bg-[#3460f0]" />
                <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#ffb703] flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#ffb703]" />
                  LUXURY ACCOMMODATION IN MASAKA, KIGALI
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-normal tracking-tight leading-[1.12]">
                Refined Comfort.{" "}
                <span className="italic font-light text-transparent bg-clip-text bg-gradient-to-r from-blue-300 via-white to-amber-200">
                  Unmatched Convenience.
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-base sm:text-lg text-slate-300 font-light leading-relaxed max-w-2xl">
                Experience premium living at <strong className="text-white font-medium">ELITE Apartments</strong>,
                seamlessly situated at Spiderman Game Center Ltd. Enjoy modern, fully furnished residences tailored for
                family stays, weekend getaways, and extended visits in Masaka, Kigali.
              </p>

              {/* Primary & Secondary Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#units"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white font-semibold text-sm shadow-xl shadow-[#3460f0]/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
                >
                  <span>EXPLORE APARTMENTS</span>
                  <span className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href="https://wa.me/250787157798?text=Hello%20ELITE%20Apartments!%20I%20would%20like%20to%20make%20an%20instant%20WhatsApp%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-white/5 hover:bg-white/10 text-white font-semibold text-sm border border-white/20 hover:border-[#ffb703]/60 transition-all duration-300"
                >
                  <MessageCircle className="w-4 h-4 text-[#ffb703]" />
                  <span>WHATSAPP INQUIRY</span>
                </a>
              </div>

              {/* Quick Perks */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 gap-4 border-t border-white/10 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#3460f0]" />
                  <span>Fully Equipped Kitchens</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#e63946]" />
                  <span>Free Game Center Entry</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#ffb703]" />
                  <span>24/7 Gated Security</span>
                </div>
              </div>
            </div>

            {/* Right Column: Hero Visual Showcase */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#3460f0]/30 via-white/5 to-[#ffb703]/20 blur-xl opacity-70" />

                <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-[#0e162a] shadow-2xl">
                  <div className="relative h-[380px] sm:h-[440px] w-full">
                    <Image
                      src="/Images/App home.jpg"
                      alt="ELITE Apartments exterior with blue glass windows, balconies and a paved courtyard"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover object-center filter brightness-90 contrast-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080d1a] via-transparent to-black/30" />

                    {/* Top Floating Badge */}
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#080d1a]/85 backdrop-blur-md border border-white/15 text-xs text-white">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                      <span className="font-semibold text-[#ffb703]">Suites Available</span>
                      <span className="text-white/40">•</span>
                      <span>Masaka, Kigali</span>
                    </div>

                    {/* Bottom Feature Card Overlaid */}
                    <div className="absolute bottom-4 left-4 right-4 p-4 rounded-2xl bg-[#080d1a]/90 backdrop-blur-xl border border-white/10">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <span className="text-[11px] uppercase tracking-wider text-[#3460f0] font-semibold">
                            Featured Master Residence
                          </span>
                          <h2 className="text-base font-serif font-bold text-white">
                            Deluxe Penthouse Suite
                          </h2>
                          <p className="text-xs text-slate-300">
                            Panoramic city views, bespoke interiors &amp; private terrace.
                          </p>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-[#ffb703]/20 border border-[#ffb703]/40 flex items-center justify-center shrink-0">
                          <Building className="w-5 h-5 text-[#ffb703]" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Accent Floating Badge */}
                <div className="hidden sm:flex absolute -bottom-6 -left-6 items-center gap-3 p-3.5 rounded-2xl bg-[#0c1326]/95 backdrop-blur-xl border border-white/15 shadow-xl">
                  <div className="w-10 h-10 rounded-xl bg-[#3460f0]/20 border border-[#3460f0]/40 flex items-center justify-center">
                    <Utensils className="w-5 h-5 text-[#3460f0]" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">In-House Bakery &amp; Dining</div>
                    <div className="text-[11px] text-slate-400">Breakfast &amp; coffee at your door</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Trust Stats Bar (Overlapping Hero) */}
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
                    className={`w-12 h-12 rounded-2xl ${item.bg} border ${item.border} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}
                  >
                    <Icon className={`w-6 h-6 ${item.color}`} />
                  </div>
                  <div>
                    <div className="font-serif text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {item.metric}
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

      {/* 4. Featured Units & Apartment Layouts (Pristine Light Architectural Section) */}
      <section id="units" className="relative py-24 sm:py-32 bg-[#fafbfe] text-[#0f172a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row matching ARCOVA "Spaces That Define Excellence" */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-[#3460f0]" />
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#3460f0]">
                  FEATURED ACCOMMODATIONS
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight">
                Spaces Designed for <span className="italic font-light text-[#3460f0]">Superior Living</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-light max-w-2xl">
                Every unit at ELITE Apartments blends contemporary luxury aesthetics with the warmth
                of home. Fully equipped kitchens, quiet work desks, and immediate access to recreation.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <button
                onClick={() => setBookingModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#3460f0] text-slate-800 hover:text-[#3460f0] bg-white transition-all shadow-sm"
              >
                <span>VIEW ALL UNITS</span>
                <ArrowUpRight className="w-4 h-4 text-[#3460f0]" />
              </button>
            </div>
          </div>

          {/* Asymmetric Cards Grid matching ARCOVA Projects Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            {/* Card 1: Executive Studio (Large 7-Col Anchor) */}
            <div className="md:col-span-7 group relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-900 min-h-[440px] flex flex-col justify-end p-6 sm:p-8 card-luxury-hover">
              <Image
                src={units[0].image}
                alt={units[0].name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${units[0].badgeBg}`}>
                    {units[0].badge}
                  </span>
                  <span className="text-xs text-white font-serif font-bold bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    {units[0].rate}
                  </span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-white tracking-tight">
                  {units[0].name}
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm font-light leading-relaxed max-w-lg">
                  {units[0].tagline}
                </p>

                {/* Specs Pills */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {units[0].specs.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] text-slate-300 bg-white/10 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/10"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => openBookingForUnit(units[0].name)}
                    className="text-xs uppercase tracking-wider text-[#ffb703] font-bold hover:underline"
                  >
                    Reserve Studio on WhatsApp →
                  </button>
                  <button
                    onClick={() => openBookingForUnit(units[0].name)}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#3460f0] transition-colors"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Card 2 Family Suite (5 Cols) */}
            <div className="md:col-span-5 group relative rounded-3xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-900 min-h-[440px] flex flex-col justify-end p-6 sm:p-8 card-luxury-hover">
              <Image
                src={units[1].image}
                alt={units[1].name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${units[1].badgeBg}`}>
                    {units[1].badge}
                  </span>
                  <span className="text-xs text-white font-serif font-bold bg-black/50 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                    {units[1].rate}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-semibold text-white tracking-tight">
                  {units[1].name}
                </h3>
                <p className="text-slate-300 text-xs font-light leading-relaxed">
                  {units[1].tagline}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {units[1].specs.map((s, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] text-slate-300 bg-white/10 backdrop-blur-md px-2 py-0.5 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => openBookingForUnit(units[1].name)}
                    className="text-xs uppercase tracking-wider text-[#ffb703] font-bold hover:underline"
                  >
                    Reserve Family Suite →
                  </button>
                  <button
                    onClick={() => openBookingForUnit(units[1].name)}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white hover:bg-[#3460f0] transition-colors"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom 2 Complementary Units: Deluxe Penthouse & Long-Term Residence */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
            {/* Card 3: Deluxe Penthouse Suite */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 min-h-[300px] flex flex-col justify-end p-6 sm:p-7 card-luxury-hover">
              <Image
                src={units[2].image}
                alt={units[2].name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${units[2].badgeBg}`}>
                    {units[2].badge}
                  </span>
                  <span className="text-xs text-white font-serif font-bold bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                    {units[2].rate}
                  </span>
                </div>
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                  {units[2].name}
                </h4>
                <p className="text-xs text-slate-300 font-light max-w-md">
                  {units[2].tagline}
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => openBookingForUnit(units[2].name)}
                    className="text-xs text-[#ffb703] font-bold hover:underline"
                  >
                    Inquire Penthouse Availability →
                  </button>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4: Long-Term Serviced Residence */}
            <div className="group relative rounded-3xl overflow-hidden shadow-lg border border-slate-200/80 bg-slate-900 min-h-[300px] flex flex-col justify-end p-6 sm:p-7 card-luxury-hover">
              <Image
                src={units[3].image}
                alt={units[3].name}
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-75 group-hover:brightness-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${units[3].badgeBg}`}>
                    {units[3].badge}
                  </span>
                  <span className="text-xs text-white font-serif font-bold bg-black/50 backdrop-blur-md px-2.5 py-0.5 rounded-full">
                    {units[3].rate}
                  </span>
                </div>
                <h4 className="font-serif text-xl sm:text-2xl font-semibold text-white">
                  {units[3].name}
                </h4>
                <p className="text-xs text-slate-300 font-light max-w-md">
                  {units[3].tagline}
                </p>
                <div className="pt-2 flex items-center justify-between">
                  <button
                    onClick={() => openBookingForUnit(units[3].name)}
                    className="text-xs text-[#3460f0] font-bold hover:underline"
                  >
                    Request Monthly Lease Quote →
                  </button>
                  <span className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-white">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. End-to-End Amenities & Services (Dark Luxury 5-Card Layout) */}
      <section id="amenities" className="relative py-24 sm:py-32 bg-[#080d1a] text-white overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#3460f0]/10 blur-[180px] pointer-events-none" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header Row */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-[#ffb703]" />
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                  SUITE PRIVILEGES
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight">
                World-Class Amenities{" "}
                <span className="italic font-light text-[#3460f0]">At Your Doorstep</span>
              </h2>
              <p className="text-slate-400 text-sm sm:text-base font-light max-w-2xl">
                Unlike isolated apartment buildings, ELITE Apartments offers a fully self-contained
                lifestyle with on-site artisan food, child entertainment, and serene parental retreats.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <button
                onClick={() => setBookingModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold px-6 py-3.5 rounded-full bg-white/5 hover:bg-[#3460f0] border border-white/15 hover:border-[#3460f0] text-white transition-all duration-300"
              >
                <span>Reserve Your Stay</span>
                <ArrowRight className="w-4 h-4 text-[#ffb703]" />
              </button>
            </div>
          </div>

          {/* 5 Vertical Cards matching ARCOVA Services */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
            {amenities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`group relative rounded-2xl p-6 bg-[#0c1326]/70 backdrop-blur-md border border-white/10 ${item.accent} transition-all duration-300 hover:translate-y-[-6px] flex flex-col justify-between min-h-[320px]`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-8">
                      <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center transition-colors">
                        <Icon className={`w-6 h-6 ${item.iconColor}`} />
                      </div>
                      <span className="text-xs font-mono text-slate-500 font-medium">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-white tracking-tight group-hover:text-blue-200 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs text-slate-400 font-light leading-relaxed mt-3">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-6 border-t border-white/5 flex items-center justify-between mt-auto">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/5 text-slate-300">
                      {item.badge}
                    </span>
                    <button
                      onClick={() => setBookingModalOpen(true)}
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

      {/* 6. How Your Stay Works (01 to 05 Process Timeline) */}
      <section id="experience" className="relative py-24 sm:py-32 bg-[#fafbfe] text-[#0f172a] border-t border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-20">
            <div className="lg:col-span-8 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-[#3460f0]" />
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#3460f0]">
                  GUEST JOURNEY
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight">
                A Seamless Journey <span className="italic font-light text-[#3460f0]">From Booking to Comfort</span>
              </h2>
              <p className="text-slate-600 text-sm sm:text-base font-light max-w-2xl">
                Booking your luxury stay in Masaka, Kigali is fast, personalized, and transparent.
                Here is how easy it is to settle into ELITE Apartments.
              </p>
            </div>

            <div className="lg:col-span-4 lg:text-right">
              <a
                href="https://wa.me/250787157798?text=Hello%20ELITE%20Apartments!%20I%20am%20ready%20to%20reserve."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full border border-slate-300 hover:border-[#3460f0] text-slate-800 hover:text-[#3460f0] bg-white transition-all shadow-sm"
              >
                <span>START ON WHATSAPP</span>
                <ArrowRight className="w-4 h-4 text-[#3460f0]" />
              </a>
            </div>
          </div>

          {/* 5-Step Connected Timeline */}
          <div className="relative">
            <div className="hidden lg:block absolute top-7 left-12 right-12 h-[2px] border-t-2 border-dashed border-slate-200 z-0" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 sm:gap-6 relative z-10">
              {steps.map((item, idx) => (
                <div key={idx} className="group flex flex-col items-start lg:items-center lg:text-center">
                  <div className="relative mb-6">
                    <div className="w-14 h-14 rounded-full bg-white border-2 border-slate-200 group-hover:border-[#3460f0] group-hover:bg-[#3460f0] shadow-md flex items-center justify-center transition-all duration-300">
                      <span className="font-serif text-base font-bold text-slate-800 group-hover:text-white transition-colors">
                        {item.step}
                      </span>
                    </div>
                    <span className="hidden group-hover:block absolute -top-1 -right-1 w-3 h-3 rounded-full bg-[#ffb703] animate-ping" />
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-slate-900 tracking-tight group-hover:text-[#3460f0] transition-colors mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Guest Insights & Experience (Editorial Image Cards) */}
      <section className="relative py-24 sm:py-32 bg-[#080d1a] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-6 mb-16">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-6 h-[2px] bg-[#ffb703]" />
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703]">
                  GUEST INSIGHTS
                </span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white mt-2">
                Stories &amp; <span className="italic font-light text-[#3460f0]">Stay Inspiration</span>
              </h2>
            </div>

            <button
              onClick={() => setBookingModalOpen(true)}
              className="text-xs uppercase tracking-widest font-bold text-[#ffb703] hover:underline flex items-center gap-1.5"
            >
              <span>Explore All Guest Perks</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {insights.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-3xl overflow-hidden bg-[#0c1326] border border-white/10 hover:border-[#3460f0]/50 transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative h-52 w-full overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 brightness-90"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-bold uppercase tracking-wider text-[#ffb703]">
                    {item.tag}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <span className="text-[11px] font-semibold text-[#e63946] block mb-1">
                      {item.date}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-white group-hover:text-blue-200 transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 font-light mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <button
                      onClick={() => setBookingModalOpen(true)}
                      className="text-xs font-bold text-[#3460f0] group-hover:text-white flex items-center gap-1"
                    >
                      <span>Plan Your Stay</span>
                      <span>→</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Footer Section (Dark-Mode Contact Footer) */}
      <ApartmentsFooter onOpenBooking={() => setBookingModalOpen(true)} />

      {/* Interactive Apartment Booking Modal */}
      {bookingModalOpen && (
        <ApartmentBookingModal
          isOpen={bookingModalOpen}
          onClose={() => setBookingModalOpen(false)}
          defaultUnit={selectedUnit}
        />
      )}

      {/* Floating Action Buttons */}
      <FloatingActions />
    </main>
  );
}
