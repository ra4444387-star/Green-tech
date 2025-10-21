import React from 'react';
import { Button } from '@/components/ui/button'; // Assuming shadcn Button

const ProductDemoSection = () => {
  return (
    <section id="demo" className="py-20 bg-soft-black text-white text-center relative overflow-hidden">
      {/* Neon glow effect */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-96 h-96 bg-neon-green rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse-slow"></div>
        <div className="w-80 h-80 bg-electric-blue rounded-full mix-blend-screen filter blur-3xl opacity-10 animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <h2 className="text-4xl font-bold mb-12 animate-fade-in">
          Lihat Energi Anda Secara Real-Time
        </h2>
        <p className="text-lg mb-10 max-w-2xl mx-auto opacity-90 animate-slide-up">
          Saksikan bagaimana Smart Energy Monitor memberikan visualisasi data yang intuitif dan analisis AI yang mendalam untuk rumah Anda.
        </p>
        
        {/* Mockup Dashboard Placeholder */}
        <div className="relative bg-gray-800 rounded-xl shadow-2xl p-6 mb-12 max-w-5xl mx-auto border border-gray-700 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gray-700 px-4 py-1 rounded-b-lg text-sm text-metallic-gray">
            Live Dashboard
          </div>
          <div className="h-64 md:h-96 bg-gray-900 rounded-lg flex items-center justify-center text-metallic-gray text-xl italic">
            {/* Placeholder for a dynamic chart/dashboard image */}
            <img src="/placeholder.svg" alt="Smart Energy Monitor Dashboard Mockup" className="w-full h-full object-cover rounded-lg opacity-70" />
          </div>
          <div className="mt-4 text-left text-sm text-metallic-gray">
            <p>AI Analytics: Pola penggunaan optimal terdeteksi.</p>
            <p>Notifikasi: Konsumsi AC di ruang tamu melebihi batas normal.</p>
          </div>
        </div>

        <Button className="bg-neon-green hover:bg-electric-blue text-white font-bold text-lg px-10 py-6 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 animate-neon-glow">
          Coba Demo Sekarang
        </Button>
      </div>
    </section>
  );
};

export default ProductDemoSection;