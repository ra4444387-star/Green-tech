import React from 'react';
import { Button } from '@/components/ui/button'; // Assuming shadcn Button

const HeroSection = () => {
  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden
                        bg-gradient-to-br from-electric-blue to-neon-green text-white p-4">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon-green rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto animate-fade-in">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 drop-shadow-lg">
          ⚡ Smart Energy Monitor – Pantau, Hemat, dan Kendalikan Energi Anda dengan AI.
        </h1>
        <p className="text-lg md:text-xl mb-10 opacity-90">
          Solusi pintar untuk mengurangi konsumsi listrik hingga 30% dengan analisis otomatis berbasis AI.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Button className="bg-neon-green hover:bg-white hover:text-neon-green text-white font-bold text-lg px-8 py-6 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 animate-neon-glow">
            Mulai Pantau Sekarang
          </Button>
          <Button variant="outline" className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-electric-blue font-semibold text-lg px-8 py-6 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
            Pelajari Cara Kerjanya
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;