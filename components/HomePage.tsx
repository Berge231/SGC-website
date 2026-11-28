"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import FeaturedAttractions from "@/components/FeaturedAttractions";
import ServicesGrid from "@/components/ServicesGrid";
import ProcessTimeline from "@/components/ProcessTimeline";
import MenuShowcase from "@/components/MenuShowcase";
import PartyPackages from "@/components/PartyPackages";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import BookingContactSection from "@/components/BookingContactSection";
import Footer from "@/components/Footer";
import BookingModal from "@/components/BookingModal";
import FloatingActions from "@/components/FloatingActions";
import type { CatalogProduct } from "@/lib/types";

export default function HomePage({ menuItems }: { menuItems: CatalogProduct[] }) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const handleOpenBooking = () => {
    setBookingModalOpen(true);
  };

  const handleCloseBooking = () => {
    setBookingModalOpen(false);
  };

  return (
    <main className="min-h-screen flex flex-col bg-[#080d1a] text-slate-100 selection:bg-[#3460f0] selection:text-white relative">
      {/* Sticky Global Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Hero Section */}
      <HeroSection onOpenBooking={handleOpenBooking} />

      {/* Overlapping Floating Metric Pill (ARCOVA-style) */}
      <StatsBar />

      <section aria-labelledby="pizza-promo-heading" className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid items-center gap-6 rounded-3xl border border-white/10 bg-[#0c1326]/90 p-5 backdrop-blur-2xl shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)] sm:p-8">
          <Image
            src="/food-and-drinks-menu/Images/Pizza%20Promotion.png"
            alt="Spiderman Game Center Wednesday pizza promotion flyer"
            width={1080}
            height={1080}
            sizes="(min-width: 640px) 260px, 90vw"
            className="mx-auto h-auto w-full max-w-64 rounded-2xl sm:order-none order-last"
          />
          <div>
            <p className="text-sm font-semibold text-slate-400">Every Wednesday in Masaka, Kigali</p>
            <h2 id="pizza-promo-heading" className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl">
              Buy one pizza, get one free
            </h2>
            <Link
              href="/food-and-drinks-menu?category=pizza#menu-items"
              className="mt-5 inline-flex rounded-full bg-[#ffb703] px-6 py-3 text-sm font-bold text-slate-950 hover:bg-amber-300"
            >
              View pizza menu <span aria-hidden="true" className="ml-2">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Attractions ("Spaces That Define Joy & Wonder" - Pristine Light Section) */}
      <FeaturedAttractions onOpenBooking={handleOpenBooking} />

      {/* End-to-End Solutions ("Our Services" - Dark Architectural 5-Card Section) */}
      <ServicesGrid onOpenBooking={handleOpenBooking} />

      {/* The Guest Journey ("Our Process" - 01 to 05 Timeline Section) */}
      <ProcessTimeline onOpenBooking={handleOpenBooking} />

      {/* In-House Bakery & Restaurant Showcase */}
      <MenuShowcase items={menuItems} />

      {/* Parties, Celebrations & Seasonal Calendar */}
      <PartyPackages onOpenBooking={handleOpenBooking} />

      {/* About Us (10+ Years Legacy, Safety & Family Mission) */}
      <AboutSection onOpenBooking={handleOpenBooking} />

      {/* Customer Reviews & Google 4.0 Rating */}
      <TestimonialsSection />

      {/* Contact, Plus Code 2642+FQ & Interactive Map */}
      <BookingContactSection />

      {/* Global Footer & Pre-Footer Banner */}
      <Footer onOpenBooking={handleOpenBooking} />

      {/* Interactive Booking Modal */}
      <BookingModal isOpen={bookingModalOpen} onClose={handleCloseBooking} />

      {/* Floating Action Buttons */}
      <FloatingActions />
    </main>
  );
}
