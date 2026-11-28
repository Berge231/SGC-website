"use client";

import { useState, useEffect } from "react";
import { MessageCircle, Phone, ArrowUp } from "lucide-react";

export default function FloatingActions() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* Scroll to Top */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="w-10 h-10 rounded-full bg-[#0c1326]/90 border border-white/15 text-slate-300 hover:text-white flex items-center justify-center shadow-lg transition-all hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Floating Call Button */}
      <a
        href="tel:+250789754718"
        className="group hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0c1326]/95 border border-white/20 text-white shadow-xl hover:border-[#ffb703] transition-all"
        title="Call Spiderman Game Center"
      >
        <span className="w-6 h-6 rounded-full bg-[#ffb703]/20 flex items-center justify-center text-[#ffb703] group-hover:scale-110 transition-transform">
          <Phone className="w-3.5 h-3.5" />
        </span>
        <span className="text-xs font-semibold">+250 789 754 718</span>
      </a>

      {/* Primary Floating WhatsApp CTA */}
      <a
        href="https://wa.me/250787157798?text=Hello%20Spiderman%20Game%20Center!%20I%20would%20like%20to%20inquire%20about%20booking%20and%20activities."
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 w-12 shrink-0 items-center justify-center sm:h-auto sm:w-auto sm:gap-2.5 sm:px-5 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white font-bold text-xs uppercase tracking-wider shadow-2xl shadow-emerald-500/40 transition-all hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        aria-label="Chat on WhatsApp"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-6 h-6 sm:w-4 sm:h-4" aria-hidden="true" />
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
