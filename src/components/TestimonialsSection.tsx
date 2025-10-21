import React from 'react';
import { Star } from 'lucide-react'; // Icon for rating
import { Card, CardContent } from '@/components/ui/card'; // Assuming shadcn Card

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Budi Santoso",
      rating: 5,
      text: "Sejak pakai Smart Energy Monitor, tagihan listrik saya turun drastis! Antarmukanya mudah dipahami dan notifikasinya sangat membantu.",
      avatar: "/placeholder.svg", // Placeholder for user avatar
    },
    {
      name: "Siti Aminah",
      rating: 5,
      text: "Produk ini mengubah cara saya melihat konsumsi energi. Saya jadi lebih sadar dan bisa menghemat tanpa mengurangi kenyamanan.",
      avatar: "/placeholder.svg", // Placeholder for user avatar
    },
    {
      name: "Joko Susilo",
      rating: 5,
      text: "Integrasi dengan rumah pintar saya berjalan mulus. Analisis AI-nya akurat dan rekomendasi penghematannya sangat efektif.",
      avatar: "/placeholder.svg", // Placeholder for user avatar
    },
  ];

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-background text-soft-black dark:text-white">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-4xl font-bold mb-12 animate-fade-in">
          Dipercaya oleh Rumah & Bisnis di Seluruh Indonesia
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white dark:bg-gray-800 animate-slide-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <CardContent className="p-0">
                <div className="flex items-center justify-center mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4 border-2 border-neon-green"
                  />
                  <div>
                    <h3 className="text-xl font-semibold text-electric-blue dark:text-neon-green">
                      {testimonial.name}
                    </h3>
                    <div className="flex justify-center mt-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 dark:text-metallic-gray italic">
                  "{testimonial.text}"
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;