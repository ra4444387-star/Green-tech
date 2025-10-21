import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button'; // Assuming shadcn Button

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-md transition-all duration-300 border-b border-gray-200 dark:bg-soft-black/80 dark:border-gray-800">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="text-2xl font-bold text-electric-blue hover:text-neon-green transition-colors">
          Smart Energy Monitor
        </Link>
        <div className="hidden md:flex space-x-6">
          <Link to="#features" className="text-gray-700 hover:text-electric-blue dark:text-metallic-gray dark:hover:text-white transition-colors">
            Fitur
          </Link>
          <Link to="#benefits" className="text-gray-700 hover:text-electric-blue dark:text-metallic-gray dark:hover:text-white transition-colors">
            Manfaat
          </Link>
          <Link to="#demo" className="text-gray-700 hover:text-electric-blue dark:text-metallic-gray dark:hover:text-white transition-colors">
            Demo
          </Link>
          <Link to="#testimonials" className="text-gray-700 hover:text-electric-blue dark:text-metallic-gray dark:hover:text-white transition-colors">
            Testimoni
          </Link>
        </div>
        <Button className="bg-neon-green hover:bg-electric-blue text-white font-semibold px-6 py-2 rounded-full shadow-lg transition-all duration-300">
          Dapatkan Sekarang
        </Button>
      </div>
    </nav>
  );
};

export default Navbar;