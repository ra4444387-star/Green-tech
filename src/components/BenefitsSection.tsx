import React from 'react';
import { Lightbulb, Globe, Settings, Smartphone } from 'lucide-react'; // Icons from lucide-react

const BenefitsSection = () => {
  const benefits = [
    {
      icon: <Lightbulb className="h-8 w-8 text-neon-green" />,
      text: "Hemat hingga 30% konsumsi listrik bulanan Anda.",
    },
    {
      icon: <Globe className="h-8 w-8 text-electric-blue" />,
      text: "Dukung gaya hidup ramah lingkungan dan kurangi jejak karbon.",
    },
    {
      icon: <Settings className="h-8 w-8 text-neon-green" />,
      text: "Integrasi otomatis dan mudah dengan sistem rumah pintar yang ada.",
    },
    {
      icon: <Smartphone className="h-8 w-8 text-electric-blue" />,
      text: "Akses penuh dan kendalikan energi dari mana saja via aplikasi mobile.",
    },
  ];

  return (
    <section id="benefits" className="py-20 bg-light-blue dark:bg-soft-black text-soft-black dark:text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 animate-fade-in">
          Hemat Energi, Hemat Biaya, Selamatkan Bumi
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col items-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <div className="mb-4 p-3 rounded-full bg-neon-green/10 dark:bg-electric-blue/10">
                {benefit.icon}
              </div>
              <p className="text-lg font-medium text-gray-800 dark:text-metallic-gray">
                {benefit.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BenefitsSection;