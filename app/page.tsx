"use client";

import { useState } from "react";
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

export default function Home() {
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

      {/* Featured Attractions ("Spaces That Define Joy & Wonder" - Pristine Light Section) */}
      <FeaturedAttractions onOpenBooking={handleOpenBooking} />

      {/* End-to-End Solutions ("Our Services" - Dark Architectural 5-Card Section) */}
      <ServicesGrid onOpenBooking={handleOpenBooking} />

      {/* The Guest Journey ("Our Process" - 01 to 05 Timeline Section) */}
      <ProcessTimeline onOpenBooking={handleOpenBooking} />

      {/* In-House Bakery & Restaurant Showcase */}
      <MenuShowcase onOpenBooking={handleOpenBooking} />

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
