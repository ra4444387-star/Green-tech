import React from 'react';
import { Button } from '@/components/ui/button'; // Assuming shadcn Button

const CallToActionSection = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-neon-green to-electric-blue text-white text-center relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-neon-green rounded-full mix-blend-overlay filter blur-3xl animate-pulse-slow delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 animate-fade-in">
        <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight drop-shadow-lg">
          Mulai Langkah Cerdas untuk Masa Depan Hijau
        </h2>
        <p className="text-lg md:text-xl mb-10 max-w-3xl mx-auto opacity-90">
          Kendalikan penggunaan energi Anda — bukan sebaliknya. Bergabunglah dengan ribuan rumah tangga yang sudah merasakan manfaat Smart Energy Monitor.
        </p>
        <Button className="bg-white text-electric-blue hover:bg-electric-blue hover:text-white font-bold text-xl px-12 py-7 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 animate-neon-glow">
          Dapatkan Smart Energy Monitor Sekarang
        </Button>
      </div>
    </section>
  );
};

export default CallToActionSection;