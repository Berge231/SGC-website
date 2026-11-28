"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight, MessageCircle } from "lucide-react";
import BrandLogo from "./BrandLogo";

export default function Footer({ onOpenBooking }: { onOpenBooking: () => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050811] text-white border-t border-white/10 relative overflow-hidden">
      {/* Pre-Footer Luxury CTA Banner matching ARCOVA "Let's Build Something Extraordinary" */}
      <div className="border-b border-white/10 py-16 sm:py-20 bg-gradient-to-b from-[#080d1a] to-[#050811]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Headline & Action */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703] block">
                CREATE LIFELONG MEMORIES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
                Let&apos;s Create Something{" "}
                <span className="italic font-light text-[#3460f0]">Unforgettable</span>
              </h2>
              <p className="text-slate-400 text-sm font-light max-w-md">
                Whether it is an intimate family breakfast, a high-tech motorcycle racing tournament,
                or a 50-guest superhero birthday extravaganza.
              </p>
              <div>
                <button
                  onClick={onOpenBooking}
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#ffb703] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-amber-500/20"
                >
                  <span>Book Your Celebration</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-950" />
                </button>
              </div>
            </div>

            {/* Right Contact Pill Box matching ARCOVA */}
            <div className="lg:col-span-6 bg-[#0c1326]/80 p-8 rounded-3xl border border-white/10 space-y-4">
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                <Mail className="w-4 h-4 text-[#3460f0] shrink-0" />
                <a href="mailto:spidermangamecenter@gmail.com" className="hover:text-white transition-colors">
                  spidermangamecenter@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                <Phone className="w-4 h-4 text-[#ffb703] shrink-0" />
                <div className="flex flex-wrap gap-2">
                  <a href="tel:+250789754718" className="hover:text-white transition-colors">
                    +250 789 754 718
                  </a>
                  <span>/</span>
                  <a href="tel:+250787157798" className="hover:text-white transition-colors">
                    +250 787 157 798
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#e63946] shrink-0" />
                <span>Masaka, Kigali, Rwanda (Plus Code: <strong>2642+FQ Kigali</strong>)</span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Open Daily until 10:00 PM (Monday - Sunday)</span>
              </div>

              {/* Social icons row */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mr-2">
                  Follow Us:
                </span>
                <a
                  href="https://wa.me/250787157798"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/5 hover:bg-[#3460f0] flex items-center justify-center text-white transition-colors"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                
                
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main 3-Column Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          {/* Column 1: About & Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo />
            <p className="text-slate-400 text-xs font-light leading-relaxed max-w-sm mt-3">
              Spiderman Game Center Ltd brings together activities and celebrations for children,
              parents, and school communities across Rwanda.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#ffb703] font-semibold pt-1">
              <span>Family Experiences in Masaka</span>
              <span className="text-white/30">•</span>
              <span>Play · Dine · Celebrate</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white mb-4">
              Explore Attractions
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li>
                <Link href="/#attractions" className="hover:text-white transition-colors">
                  Motorcycle Racing Simulator
                </Link>
              </li>
              <li>
                <Link href="/#attractions" className="hover:text-white transition-colors">
                  Secure Soft Play Sanctuary
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-white transition-colors">Gallery</Link>
              </li>
              <li>
                <Link href="/sgc-bakery" className="hover:text-[#ffb703] transition-colors">
                  SGC Bakery &amp; Custom Cakes
                </Link>
              </li>
              <li>
                <Link href="/food-and-drinks-menu" className="hover:text-[#3460f0] transition-colors">
                  Food &amp; Drinks Full Digital Menu
                </Link>
              </li>
              <li>
                <Link href="/#events" className="hover:text-white transition-colors">
                  Superhero Birthday Packages
                </Link>
              </li>
              <li>
                <Link href="/#events" className="hover:text-white transition-colors">
                  Mobile Playground Rentals
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Operating Hours */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white mb-4">
              Sanctuary Hours &amp; Location
            </h4>
            <div className="space-y-2 text-xs text-slate-400 font-light">
              <p>
                <strong className="text-white">Operating Hours:</strong> Open Daily until 10:00 PM
              </p>
              <p>
                <strong className="text-white">Primary Phone:</strong> +250 789 754 718
              </p>
              <p>
                <strong className="text-white">Booking WhatsApp:</strong> +250 787 157 798
              </p>
              <p>
                <strong className="text-white">Location:</strong> Masaka, Kigali, Rwanda
              </p>
              <p>
                <strong className="text-white">Plus Code:</strong> 2642+FQ Kigali
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} Spiderman Game Center Ltd. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <Link href="/#hero" className="hover:text-slate-400 transition-colors">
              Back to Top ↑
            </Link>
            <span className="text-white/20">•</span>
            <span className="text-slate-400">Masaka, Kigali, Rwanda</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
