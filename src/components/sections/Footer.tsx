'use client';

import { motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';

export default function Footer() {
  const handleScrollTop = () => {
    // Lenis smooth scroll back to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative w-full py-12 px-6 md:px-12 lg:px-24 bg-transparent border-t border-white/5 overflow-hidden z-10">
      <div className="max-w-7xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Logo Emblem & Legal */}
        <div className="flex items-center gap-4">
          <div className="relative w-8 h-8 rounded-full border border-gold/40 flex items-center justify-center animate-[spin_12s_linear_infinite] cursor-pointer">
            <span className="text-[10px] font-bold text-gold font-display">K</span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-xs text-[#F5F5F7] font-semibold tracking-wide font-display">
              Kartikey.
            </span>
            <span className="text-[10px] text-luxury-gray font-mono uppercase tracking-widest mt-0.5">
              © {new Date().getFullYear()} All Rights Reserved.
            </span>
          </div>
        </div>

        {/* Right Side: Back to Top */}
        <div className="flex items-center gap-6">
          <span className="text-xs text-luxury-gray font-sans font-light hidden sm:inline-block">
            Designed for Cinematic Excellence
          </span>
          
          <Magnetic>
            <button
              onClick={handleScrollTop}
              className="flex items-center justify-center w-11 h-11 rounded-full border border-white/10 hover:border-gold/50 text-[#F5F5F7] hover:text-gold transition-colors duration-300 bg-white/[0.01] cursor-pointer"
              aria-label="Scroll back to top"
            >
              <ArrowUp className="w-4 h-4 animate-bounce" />
            </button>
          </Magnetic>
        </div>
      </div>
    </footer>
  );
}
