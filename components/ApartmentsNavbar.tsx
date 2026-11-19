"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Menu, X, Clock, MapPin, Sparkles, Building, ArrowLeft } from "lucide-react";

export default function ApartmentsNavbar({ }: { onOpenBooking?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "#about" },
    { name: "Suites", href: "#units" },
    { name: "Amenities", href: "#amenities" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      {/* Top micro status ticker */}
      <div className="bg-[#050811] text-xs text-slate-400 border-b border-white/5 py-1.5 px-4 hidden xl:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#3460f0]" />
              Masaka, Kigali, Rwanda (Plus Code: <strong className="text-white">2642+FQ</strong>)
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#ffb703]" />
              24/7 Concierge &amp; Gated Security
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider">
            <span className="text-[#ffb703] flex items-center gap-1 font-medium">
              <Sparkles className="w-3 h-3 text-[#ffb703]" />
              Fully Furnished Luxury Suites
            </span>
            <span className="text-white/30">•</span>
            <Link href="/" className="text-slate-300 hover:text-white flex items-center gap-1">
              <ArrowLeft className="w-3 h-3 text-[#3460f0]" />
              Spiderman Game Center Ltd
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Luxury Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080d1a]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3"
            : "bg-[#080d1a]/85 backdrop-blur-md border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Brand Logo: ELITE Apartments by Spiderman Game Center Ltd */}
          <Link href="/apartments" className="group flex items-center gap-3 shrink-0">
            <div className="relative flex items-center justify-center w-11 h-11 rounded-xl bg-gradient-to-br from-[#0c1326] via-[#101c3b] to-[#1a2b56] border border-[#3460f0]/40 shadow-lg group-hover:border-[#ffb703] transition-all duration-300">
              <Building className="w-5 h-5 text-[#ffb703] group-hover:scale-110 transition-transform" />
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#3460f0] animate-pulse" />
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif tracking-widest text-lg font-bold leading-none text-white">
                  ELITE
                </span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#ffb703]/20 text-[#ffb703] border border-[#ffb703]/30">
                  APARTMENTS
                </span>
              </div>
              <span className="text-[10px] tracking-[0.18em] uppercase font-medium text-slate-400 mt-0.5">
                By Spiderman Game Center Ltd
              </span>
            </div>
          </Link>

          {/* Center Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5 whitespace-nowrap shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="header-menu-link"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Action: BOOK VIA WHATSAPP */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 whitespace-nowrap">
            <a
              href="tel:+250787157798"
              className="flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all"
              title="Call Us"
            >
              <Phone className="w-3.5 h-3.5 text-[#3460f0]" />
              <span className="hidden 2xl:inline">+250 787 157 798</span>
            </a>

            <a
              href="https://wa.me/250789754718?text=Hello%20ELITE%20Apartments!%20I%20would%20like%20to%20inquire%20about%20booking%20an%20apartment%20suite%20at%20Spiderman%20Game%20Center."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white text-xs font-bold tracking-wide shadow-lg shadow-[#3460f0]/30 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 text-[#ffb703]" />
              <span>BOOK VIA WHATSAPP</span>
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white"
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="apartments-mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div id="apartments-mobile-navigation" className="xl:hidden max-h-[calc(100dvh-80px)] overflow-y-auto bg-[#0a1020] border-b border-white/10 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
                >
                  {link.name}
                </a>
              ))}
              <Link
                href="/"
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-[#ffb703] py-1"
              >
                ← Back to Spiderman Game Center Home
              </Link>
            </nav>
            <div className="pt-2">
              <a
                href="https://wa.me/250789754718?text=Hello%20ELITE%20Apartments!%20I%20would%20like%20to%20book%20a%20suite."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-[#3460f0] text-sm font-bold text-white shadow-md shadow-[#3460f0]/30"
              >
                <MessageCircle className="w-4 h-4 text-[#ffb703]" />
                BOOK VIA WHATSAPP (+250 789 754 718)
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
