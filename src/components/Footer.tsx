import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-soft-black text-metallic-gray py-8 text-center">
      <div className="container mx-auto">
        <p>&copy; {new Date().getFullYear()} Smart Energy Monitor. All rights reserved.</p>
        <p className="mt-2 text-sm">Dibuat dengan 💚 untuk masa depan yang lebih hijau.</p>
      </div>
    </footer>
  );
};

export default Footer;