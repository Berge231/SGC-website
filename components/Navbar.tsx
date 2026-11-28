"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Phone, MessageCircle, Menu, X, Clock, MapPin, Sparkles } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function Navbar({ }: { onOpenBooking?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [foodMenuOpen, setFoodMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Top micro status ticker */}
      <div className="bg-[#050811] text-xs text-slate-400 border-b border-white/5 py-1.5 px-4 hidden xl:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-[#3460f0]" />
              Masaka, Kigali, Rwanda (Code: <strong className="text-white">2642+FQ</strong>)
            </span>
            <span className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-[#ffb703]" />
              Open Daily until 10:00 PM
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] uppercase tracking-wider">
            <span className="text-[#ffb703] flex items-center gap-1 font-medium">
              <Sparkles className="w-3 h-3 text-[#ffb703]" />
              Family Fun in Masaka
            </span>
            <span className="text-white/30">•</span>
            <span className="text-slate-300">Games · Cakes · Dining · Stays</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Luxury Navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#080d1a]/95 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3"
            : "bg-[#080d1a]/75 backdrop-blur-md border-b border-white/5 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          {/* Logo & Tagline */}
          <div className="shrink-0">
            <BrandLogo />
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden xl:flex items-center gap-0.5 whitespace-nowrap shrink-0">
            <Link
              href="/#hero"
              className="header-menu-link"
            >
              Home
            </Link>
            <Link
              href="/#about"
              className="header-menu-link"
            >
              About
            </Link>
            <Link
              href="/#attractions"
              className="header-menu-link"
            >
              Attractions
            </Link>

            {/* Food & Bakery with Dropdown */}
            <div
              className="relative group"
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setFoodMenuOpen(false);
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setFoodMenuOpen(false);
                  event.currentTarget.querySelector("button")?.focus();
                }
              }}
            >
              <button
                type="button"
                className="header-menu-link flex items-center gap-1.5"
                aria-expanded={foodMenuOpen}
                aria-controls="desktop-food-navigation"
                onClick={() => setFoodMenuOpen((open) => !open)}
              >
                <span>Food &amp; Bakery</span>
                <span className={`text-[10px] text-[#ffb703] transition-transform duration-200 ${foodMenuOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </button>

              {/* Dropdown Menu */}
              <div id="desktop-food-navigation" hidden={!foodMenuOpen} className="absolute top-full left-0 pt-2 z-50 whitespace-normal">
                <div className="w-64 rounded-2xl bg-[#0c1326] border border-white/15 p-2 shadow-2xl backdrop-blur-xl space-y-1 animate-in fade-in slide-in-from-top-2 duration-150">
                  <Link
                    href="/food-and-drinks-menu"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group/item"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#3460f0]/20 text-[#3460f0] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform">
                      🍽️
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white group-hover/item:text-blue-200 transition-colors">
                        Food &amp; Drinks Menu
                      </div>
                      <div className="text-xs leading-relaxed text-slate-400">
                        Dishes, pizzas, brochettes &amp; juices
                      </div>
                    </div>
                  </Link>

                  <Link
                    href="/sgc-bakery"
                    className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-colors group/item"
                  >
                    <span className="w-8 h-8 rounded-lg bg-[#ffb703]/20 text-[#ffb703] flex items-center justify-center shrink-0 mt-0.5 group-hover/item:scale-110 transition-transform">
                      🥖
                    </span>
                    <div>
                      <div className="text-sm font-semibold text-white group-hover/item:text-amber-200 transition-colors">
                        Bakery Menu
                      </div>
                      <div className="text-xs leading-relaxed text-slate-400">
                        Fresh breads, pastries &amp; custom cakes
                      </div>
                    </div>
                  </Link>

                  <div className="h-[1px] bg-white/10 my-1" />

                  <Link
                    href="/#menu"
                    className="flex items-center justify-between p-2 rounded-xl text-[11px] text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
                  >
                    <span>View Section Highlights</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>

            <Link
              href="/apartments"
              className="header-menu-link flex items-center gap-1.5"
            >
              <span>Apartments</span>
              <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-[#ffb703]/20 text-[#ffb703] border border-[#ffb703]/40">
                ELITE
              </span>
            </Link>

            <Link
              href="/#events"
              className="header-menu-link"
            >
              Parties
            </Link>
            <Link href="/gallery" className="header-menu-link">
              Gallery
            </Link>
            <Link
              href="/#contact"
              className="header-menu-link"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop CTA actions */}
          <div className="hidden sm:flex items-center gap-2 shrink-0 whitespace-nowrap">
            {/* Phone link */}
            <a
              href="tel:+250789754718"
              className="group flex items-center gap-2 px-3.5 py-2 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-xs font-semibold text-white transition-all"
              title="Call Us"
            >
              <span className="w-6 h-6 rounded-full bg-[#3460f0]/20 flex items-center justify-center text-[#3460f0] group-hover:scale-110 transition-transform">
                <Phone className="w-3.5 h-3.5" />
              </span>
              <span className="hidden 2xl:inline">+250 789 754 718</span>
              <span className="2xl:hidden">Call</span>
            </a>

            {/* WhatsApp Direct Booking CTA */}
            <a
              href="https://wa.me/250787157798?text=Hello%20Spiderman%20Game%20Center!%20I%20would%20like%20to%20inquire%20about%20booking%20and%20activities."
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#3460f0] hover:bg-[#284ecc] text-white text-xs font-semibold tracking-wide shadow-lg shadow-[#3460f0]/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <MessageCircle className="w-4 h-4 text-[#ffb703]" />
              <span>Book via WhatsApp</span>
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden p-2 rounded-lg bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            aria-controls="main-mobile-navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile slide-down menu */}
        {mobileMenuOpen && (
          <div id="main-mobile-navigation" className="xl:hidden max-h-[calc(100dvh-80px)] overflow-y-auto bg-[#0a1020] border-b border-white/10 px-6 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
            <nav className="flex flex-col space-y-2">
              <Link
                href="/#hero"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
              >
                Home
              </Link>
              <Link
                href="/#about"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
              >
                About Us
              </Link>
              <Link
                href="/#attractions"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
              >
                Attractions
              </Link>

              {/* Two Tags for Food & Bakery in Mobile Menu */}
              <div className="py-2 space-y-2 border-b border-white/5">
                <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400 block">
                  Food &amp; Bakery Menus
                </span>
                <Link
                  href="/food-and-drinks-menu"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 hover:bg-[#3460f0]/20 text-slate-200 hover:text-white"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#3460f0]/30 text-[#3460f0] flex items-center justify-center text-xs">
                    🍽️
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">Food &amp; Drinks Menu</div>
                    <div className="text-xs leading-relaxed text-slate-400">Meals, pizzas, juices &amp; specials</div>
                  </div>
                </Link>
                <Link
                  href="/sgc-bakery"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-2.5 p-2 rounded-xl bg-white/5 hover:bg-[#ffb703]/20 text-slate-200 hover:text-white"
                >
                  <span className="w-7 h-7 rounded-lg bg-[#ffb703]/30 text-[#ffb703] flex items-center justify-center text-xs">
                    🥖
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-white">Bakery Menu</div>
                    <div className="text-xs leading-relaxed text-slate-400">Fresh daily breads &amp; celebration cakes</div>
                  </div>
                </Link>
              </div>

              <Link
                href="/apartments"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between text-base font-medium text-slate-200 hover:text-[#ffb703] py-2 border-b border-white/5"
              >
                <span>ELITE Apartments</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-[#ffb703]/20 text-[#ffb703] border border-[#ffb703]/30">
                  Suites
                </span>
              </Link>

              <Link
                href="/#events"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
              >
                Parties &amp; Events
              </Link>
              <Link
                href="/gallery"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
              >
                Gallery
              </Link>
              <Link
                href="/#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-base font-medium text-slate-200 hover:text-[#3460f0] py-1 border-b border-white/5"
              >
                Contact &amp; Map
              </Link>
            </nav>
            <div className="pt-3 flex flex-col gap-3">
              <a
                href="tel:+250789754718"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-white"
              >
                <Phone className="w-4 h-4 text-[#3460f0]" />
                Call +250 789 754 718
              </a>
              <a
                href="https://wa.me/250787157798?text=Hello%20Spiderman%20Game%20Center!%20I%20would%20like%20to%20book%20a%20visit."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-[#3460f0] text-sm font-semibold text-white shadow-md shadow-[#3460f0]/30"
              >
                <MessageCircle className="w-4 h-4 text-[#ffb703]" />
                Book via WhatsApp (+250 787 157 798)
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
