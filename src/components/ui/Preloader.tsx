'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface PreloaderProps {
  onComplete: () => void;
}

const words = [
  "INNOVATION",
  "CRAFTSMANSHIP",
  "LUXURY",
  "EXPERIENCE",
  "CREATIVITY",
  "PRECISION",
  "ORIGIN LABS"
];

export default function Preloader({ onComplete }: PreloaderProps) {
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  // Speed up progress
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 800); // Allow exit animation to finish
          }, 400);
          return 100;
        }
        // Random incremental steps
        const next = prev + Math.floor(Math.random() * 8) + 4;
        return next > 100 ? 100 : next;
      });
    }, 60);

    return () => clearInterval(timer);
  }, [onComplete]);

  // Cycle through luxury words
  useEffect(() => {
    if (progress >= 100) return;
    const wordTimer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 250);

    return () => clearInterval(wordTimer);
  }, [progress]);

  const slideUp = {
    initial: { top: 0 },
    exit: {
      top: "-100vh",
      transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] as const, delay: 0.2 }
    }
  };

  const textReveal = {
    initial: { y: 100, opacity: 0 },
    animate: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <AnimatePresence mode="wait">
      {!isDone && (
        <motion.div
          variants={slideUp}
          initial="initial"
          exit="exit"
          className="fixed top-0 left-0 w-screen h-screen bg-[#0B0B0C] z-[9999] flex flex-col justify-between p-12 md:p-24 overflow-hidden"
        >
          {/* Top Branding */}
          <div className="flex items-center justify-between">
            <span className="text-gold font-bold tracking-widest text-lg">K.</span>
            <span className="text-xs uppercase tracking-widest text-luxury-gray">
              Personal Portfolio v2.0
            </span>
          </div>

          {/* Center Cinematic Words */}
          <div className="relative overflow-hidden h-[1.5em] md:h-[2em] flex items-center justify-center">
            <motion.p
              key={index}
              initial={{ y: "100%", opacity: 0, filter: "blur(5px)" }}
              animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
              exit={{ y: "-100%", opacity: 0, filter: "blur(5px)" }}
              transition={{ duration: 0.4, ease: [0.215, 0.61, 0.355, 1] as const }}
              className="text-3xl md:text-6xl font-bold font-display tracking-widest text-[#F5F5F7]"
            >
              {words[index]}
            </motion.p>
          </div>

          {/* Bottom Progress Counter */}
          <div className="flex flex-col gap-6">
            <div className="flex items-end justify-between font-mono">
              <span className="text-xs text-luxury-gray tracking-widest uppercase">
                Loading Artifacts
              </span>
              <span className="text-4xl md:text-7xl font-bold text-gold">
                {progress}%
              </span>
            </div>

            {/* Glowing gold progress bar */}
            <div className="w-full h-[2px] bg-white/5 relative overflow-hidden">
              <motion.div
                className="h-full bg-gold shadow-[0_0_15px_#C6A15B]"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
