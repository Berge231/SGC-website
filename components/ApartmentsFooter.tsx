"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, Clock, ArrowUpRight, MessageCircle, Building } from "lucide-react";

export default function ApartmentsFooter({ }: { onOpenBooking: () => void }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#050811] text-white border-t border-white/10 relative overflow-hidden">
      {/* Pre-Footer Luxury CTA Banner matching Section 8 specification */}
      <div className="border-b border-white/10 py-16 sm:py-20 bg-gradient-to-b from-[#080d1a] to-[#050811]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Callout */}
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#ffb703] block">
                PREMIUM RESIDENTIAL SUITES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-white leading-tight">
                Ready to Book Your Stay at{" "}
                <span className="italic font-light text-[#3460f0]">ELITE Apartments?</span>
              </h2>
              <p className="text-slate-400 text-sm font-light max-w-md">
                Experience modern luxury, quiet parent lounges, and direct access to Spiderman Game Center&apos;s
                dining and entertainment in Masaka, Kigali.
              </p>
              <div>
                <a
                  href="https://wa.me/250789754718?text=Hello%20ELITE%20Apartments!%20I%20am%20ready%20to%20start%20my%20reservation."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#ffb703] hover:bg-amber-400 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-amber-500/20"
                >
                  <MessageCircle className="w-4 h-4 text-slate-950" />
                  <span>START RESERVATION VIA WHATSAPP</span>
                  <ArrowUpRight className="w-4 h-4 text-slate-950" />
                </a>
              </div>
            </div>

            {/* Center Details Pill Box matching Section 8 specification */}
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
                  <a href="tel:+250787157798" className="hover:text-white transition-colors">
                    +250 787 157 798
                  </a>
                  <span>/</span>
                  <a href="tel:+250789754718" className="hover:text-white transition-colors">
                    +250 789 754 718
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                <MapPin className="w-4 h-4 text-[#e63946] shrink-0" />
                <span>
                  Spiderman Game Center Ltd, Masaka, Kigali, Rwanda (Plus Code:{" "}
                  <strong className="text-white">2642+FQ Kigali</strong>)
                </span>
              </div>
              <div className="flex items-center gap-3 text-slate-300 text-xs sm:text-sm">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>24/7 Gated Security &amp; Concierge • Check-In from 2:00 PM</span>
              </div>

              {/* Social links row */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mr-2">
                  Follow Us:
                </span>
                <a
                  href="https://wa.me/250789754718"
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
          {/* Column 1: Brand & Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0c1326] via-[#101c3b] to-[#1a2b56] border border-[#ffb703]/40 flex items-center justify-center text-[#ffb703]">
                <Building className="w-5 h-5" />
              </div>
              <div>
                <span className="font-serif tracking-widest text-lg font-bold text-white block leading-none">
                  ELITE APARTMENTS
                </span>
                <span className="text-[10px] tracking-wider uppercase text-slate-400 mt-1 block">
                  By Spiderman Game Center Ltd
                </span>
              </div>
            </div>
            <p className="text-slate-400 text-xs font-light leading-relaxed max-w-sm">
              Modern fully furnished residential apartments seamlessly situated inside Spiderman Game Center Ltd in Masaka, Kigali.
              Ideal for family getaways, business trips, and extended stays.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#ffb703] font-semibold pt-1">
              <span>Masaka, Kigali</span>
              <span className="text-white/30">•</span>
              <span>24/7 Gated Security</span>
            </div>
          </div>

          {/* Column 2: Apartment Units & Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white mb-4">
              Featured Suites
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400 font-light">
              <li>
                <a href="#units" className="hover:text-white transition-colors">
                  Executive Studio Suite
                </a>
              </li>
              <li>
                <a href="#units" className="hover:text-white transition-colors">
                  2-Bedroom Family Suite
                </a>
              </li>
              <li>
                <a href="#units" className="hover:text-white transition-colors">
                  Deluxe Penthouse Suite
                </a>
              </li>
              <li>
                <a href="#units" className="hover:text-white transition-colors">
                  Long-Term Serviced Residence
                </a>
              </li>
              <li>
                <Link href="/food-and-drinks-menu" className="hover:text-[#3460f0] transition-colors">
                  On-Site Restaurant &amp; Dining
                </Link>
              </li>
              <li>
                <Link href="/sgc-bakery" className="hover:text-[#ffb703] transition-colors">
                  In-House SGC Bakery
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Location */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white mb-4">
              Apartment Concierge
            </h4>
            <div className="space-y-2 text-xs text-slate-400 font-light">
              <p>
                <strong className="text-white">Direct WhatsApp Booking:</strong> +250 789 754 718
              </p>
              <p>
                <strong className="text-white">Front Desk Call:</strong> +250 787 157 798
              </p>
              <p>
                <strong className="text-white">Email:</strong> spidermangamecenter@gmail.com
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

        {/* Bottom Bar matching Section 8 */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {currentYear} ELITE Apartments / Spiderman Game Center Ltd. All Rights Reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#hero" className="hover:text-slate-400 transition-colors">
              Back to Top ↑
            </a>
            <span className="text-white/20">•</span>
            <Link href="/" className="hover:text-slate-400 transition-colors">
              Spiderman Game Center Official
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
