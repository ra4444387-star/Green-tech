import React from 'react';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'; // Assuming shadcn Card
import { Brain, Zap, BellRing } from 'lucide-react'; // Icons from lucide-react

const FeaturesSection = () => {
  const features = [
    {
      icon: <Brain className="h-12 w-12 text-electric-blue" />,
      title: "AI Energy Analyzer",
      description: "Mempelajari pola penggunaan listrik Anda dan memberikan rekomendasi cerdas untuk penghematan.",
    },
    {
      icon: <Zap className="h-12 w-12 text-neon-green" />,
      title: "Real-Time Monitoring",
      description: "Pantau data konsumsi energi secara langsung dari perangkat Anda, kapan saja, di mana saja.",
    },
    {
      icon: <BellRing className="h-12 w-12 text-electric-blue" />,
      title: "Smart Alert System",
      description: "Dapatkan notifikasi otomatis bila konsumsi listrik berlebih atau ada anomali yang terdeteksi.",
    },
  ];

  return (
    <section id="features" className="py-20 bg-white dark:bg-background text-center">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-soft-black dark:text-white animate-fade-in">
          Bagaimana Teknologi Kami Bekerja
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6 flex flex-col items-center shadow-lg hover:shadow-xl transition-shadow duration-300 bg-metallic-gray/10 dark:bg-soft-black/50 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardHeader className="flex flex-col items-center p-0 mb-4">
                <div className="mb-4 p-3 rounded-full bg-electric-blue/10 dark:bg-neon-green/10">
                  {feature.icon}
                </div>
                <CardTitle className="text-2xl font-semibold text-electric-blue dark:text-neon-green">
                  {feature.title}
                </CardTitle>
              </CardHeader>
              <CardDescription className="text-gray-700 dark:text-metallic-gray text-center">
                {feature.description}
              </CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;