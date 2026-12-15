"use client";

import React from "react";

// Importing the new SaaS components
import MarketingNavbar from "@/components/pages/(public)/homePage/MarketingNavbar";
import Hero from "@/components/pages/(public)/homePage/Hero";
import ClientsMarquee from "@/components/pages/(public)/homePage/ClientsMarquee";
import ServicesSection from "@/components/pages/(public)/homePage/ServicesSection";
import FeaturesGrid from "@/components/pages/(public)/homePage/FeaturesGrid";
import StatsCounter from "@/components/pages/(public)/homePage/StatsCounter";
import Testimonials from "@/components/pages/(public)/homePage/Testimonials";
import CTABanner from "@/components/pages/(public)/homePage/CTABanner";
import Footer from "@/components/pages/(public)/homePage/Footer";

export default function SaaSLandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased selection:bg-primary selection:text-white">
      {/* SaaS Navigation */}
      <MarketingNavbar />

      <main>
        {/* 1. Above the Fold */}
        <Hero />
        
        {/* 2. Social Proof Ticker */}
        <ClientsMarquee />
        
        {/* 3. Core Product Modules (Tabs) */}
        <ServicesSection />
        
        {/* 4. Technical & Operational Features */}
        <FeaturesGrid />
        
        {/* 5. Scale & Trust Metrics */}
        <StatsCounter />
        
        {/* 6. Customer Success Stories */}
        <Testimonials />
        
        {/* 7. Final Conversion Push */}
        <CTABanner />
      </main>

      {/* SaaS Footer */}
      <Footer />
    </div>
  );
}