import React from 'react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import FeaturesSection from '@/components/FeaturesSection';
import BenefitsSection from '@/components/BenefitsSection';
import ProductDemoSection from '@/components/ProductDemoSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import CallToActionSection from '@/components/CallToActionSection';
import Footer from '@/components/Footer';
import { MadeWithDyad } from "@/components/made-with-dyad"; // Keep this if desired

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <BenefitsSection />
        <ProductDemoSection />
        <TestimonialsSection />
        <CallToActionSection />
      </main>
      <Footer />
      <MadeWithDyad />
    </div>
  );
};

export default Index;