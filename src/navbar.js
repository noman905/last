'use client';

import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // Icon library

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gradient-to-br from-[#FBE4E4] via-[#FBE4E4] to-[#FBE4E4] ">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 lg:px-20 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-2xl font-bold text-[#B91C1C] tracking-tight">
          Doug Pudney
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex space-x-8 text-[#000000] font-medium">
          <a href="#about" className="hover:text-[#B91C1C] transition">About</a>
          <a href="#services" className="hover:text-[#B91C1C] transition">Services</a>
          <a href="#testimonials" className="hover:text-[#B91C1C] transition">Testimonials</a>
          <a href="#contact" className="hover:text-[#B91C1C] transition">Contact</a>
        </nav>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="https://calendly.com/doug-pudney/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#B91C1C] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#991B1B] transition shadow-sm"
          >
            Book Call
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-[#B91C1C]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="md:hidden px-6 pb-4 space-y-3 bg-gradient-to-br from-[#FFF8F8] via-[#FBE4E4] to-[#FFEDED]">
          <a href="#about" className="block text-[#000000] hover:text-[#B91C1C]">About</a>
          <a href="#services" className="block text-[#000000] hover:text-[#B91C1C]">Services</a>
          <a href="#testimonials" className="block text-[#000000] hover:text-[#B91C1C]">Testimonials</a>
          <a href="#contact" className="block text-[#000000] hover:text-[#B91C1C]">Contact</a>
          <a
            href="https://calendly.com/doug-pudney/30min"
            target="_blank"
            rel="noopener noreferrer"
            className="block bg-[#B91C1C] text-white w-full text-center px-5 py-2 rounded-full font-semibold hover:bg-[#991B1B] transition shadow-sm"
          >
            Book Call
          </a>
        </div>
      )}
    </header>
  );
}
