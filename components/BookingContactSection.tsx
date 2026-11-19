"use client";

import { useState } from "react";
import Link from "next/link";
import { Phone, Mail, MapPin, Clock, MessageSquare, Send, CheckCircle2, Copy, Check } from "lucide-react";

export default function BookingContactSection() {
  const [copiedPlusCode, setCopiedPlusCode] = useState(false);
  const handleCopyPlusCode = async () => {
    try { await navigator.clipboard.writeText("2642+FQ Kigali"); setCopiedPlusCode(true); setTimeout(() => setCopiedPlusCode(false), 2500); }
    catch { setCopiedPlusCode(false); }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-32 bg-[#fafbfe] text-[#0f172a] border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16">
          <div className="lg:col-span-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="w-6 h-[2px] bg-[#3460f0]" />
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#3460f0]">
                LOCATION &amp; RESERVATIONS
              </span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-slate-900 tracking-tight">
              Visit Us in <span className="italic font-light text-[#3460f0]">Masaka, Kigali</span>
            </h2>
            <p className="text-slate-600 text-sm sm:text-base font-light max-w-2xl">
              Easy access, secure on-site parking, and open every single day until 10:00 PM.
              Reserve your party date or reach out for custom school retreat quotes.
            </p>
          </div>

          <div className="lg:col-span-4 lg:text-right">
            <button
              onClick={handleCopyPlusCode}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold px-5 py-3 rounded-full border border-slate-300 hover:border-[#3460f0] text-slate-800 bg-white transition-all shadow-sm"
            >
              {copiedPlusCode ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-[#3460f0]" />}
              <span>{copiedPlusCode ? "Plus Code Copied!" : "Plus Code: 2642+FQ Kigali"}</span>
            </button>
          </div>
        </div>

        {/* Contact Cards Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {/* Card 1: Phone */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-[#3460f0] flex items-center justify-center mb-4">
              <Phone className="w-6 h-6" />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
              Direct Inquiries
            </span>
            <h3 className="font-serif text-base font-bold text-slate-900 mt-1 mb-2">
              Call Front Desk
            </h3>
            <a
              href="tel:+250787157798"
              className="text-xs font-semibold text-[#3460f0] hover:underline block"
            >
              +250 787 157 798
            </a>
            <a
              href="tel:+250789754718"
              className="text-xs font-semibold text-slate-600 hover:underline block mt-0.5"
            >
              +250 789 754 718
            </a>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4">
              <MessageSquare className="w-6 h-6" />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
              Booking Inquiries
            </span>
            <h3 className="font-serif text-base font-bold text-slate-900 mt-1 mb-2">
              WhatsApp Support
            </h3>
            <a
              href="https://wa.me/250789754718?text=Hello%20Spiderman%20Game%20Center!%20I%20would%20like%20to%20inquire."
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-emerald-600 hover:underline block"
            >
              +250 789 754 718
            </a>
            <span className="text-[11px] text-slate-400 block mt-0.5">Contact our team</span>
          </div>

          {/* Card 3: Email */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-[#e63946] flex items-center justify-center mb-4">
              <Mail className="w-6 h-6" />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
              Official Email
            </span>
            <h3 className="font-serif text-base font-bold text-slate-900 mt-1 mb-2">
              Event Partnerships
            </h3>
            <a
              href="mailto:spidermangamecenter@gmail.com"
              className="text-xs font-semibold text-[#e63946] hover:underline block break-all"
            >
              spidermangamecenter@gmail.com
            </a>
            <span className="text-[11px] text-slate-400 block mt-0.5">School &amp; corporate quotes</span>
          </div>

          {/* Card 4: Hours */}
          <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-md hover:shadow-lg transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-[#ffb703] flex items-center justify-center mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <span className="text-[11px] uppercase tracking-wider font-bold text-slate-400">
              Operational Schedule
            </span>
            <h3 className="font-serif text-base font-bold text-slate-900 mt-1 mb-1">
              Open Daily
            </h3>
            <div className="text-xs font-bold text-slate-800">
              Monday - Sunday until 10:00 PM
            </div>
            <span className="text-[11px] text-slate-400 block mt-0.5">Holidays &amp; weekends included</span>
          </div>
        </div>

        {/* Map & Inquiry Form 2-Column Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Direct Inquiry Form */}
          <div className="lg:col-span-6 bg-white p-8 sm:p-10 rounded-3xl border border-slate-200 shadow-xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider font-bold text-[#3460f0] mb-2">
                <Send className="w-4 h-4" />
                <span>Quick Reservation &amp; Inquiry</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-slate-900 mb-2">
                Send Us a Booking Request
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 font-light mb-6">
                Choose your service and send a request through your customer account.
              </p>

              <div className="space-y-5 py-6">
                <p className="text-sm text-slate-600">Save your request to your account, receive a reference number, and follow updates from our team.</p>
                <Link href="/book" className="system-button">Request an event or visit</Link>
                <Link href="/book?kind=apartment" className="block text-sm text-blue-700 underline">Request an apartment stay</Link>
                <p className="text-xs text-slate-500">Requests remain pending until staff confirm availability. WhatsApp is available for follow-up.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Map Card */}
          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 shadow-xl bg-white flex flex-col">
            <div className="p-6 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#3460f0]/20 border border-[#3460f0]/40 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#ffb703]" />
                </div>
                <div>
                  <h4 className="font-serif text-base font-bold text-white">
                    Masaka, Kigali, Rwanda
                  </h4>
                  <p className="text-xs text-slate-400">
                    Google Maps Plus Code: <strong className="text-white">2642+FQ Kigali</strong>
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=-1.9938517%2C30.2019689"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-[#3460f0] text-xs font-semibold text-white hover:bg-[#284ecc] transition-colors shrink-0"
              >
                Open in Maps ↗
              </a>
            </div>

            {/* Embedded Google Map */}
            <div className="relative flex-1 min-h-[360px] w-full bg-slate-100">
              <iframe
                title="Spiderman Game Center Location in Masaka Kigali"
                src="https://maps.google.com/maps?q=-1.9938517,30.2019689&t=&z=17&ie=UTF8&iwloc=&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "360px" }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full filter saturate-150"
              />
            </div>

            {/* Directions & Parking Info bar */}
            <div className="p-4 bg-slate-50 border-t border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-3">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Dedicated Free On-Site Parking
              </span>
              <span className="text-slate-500">
                Paved road access from central Kigali
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
