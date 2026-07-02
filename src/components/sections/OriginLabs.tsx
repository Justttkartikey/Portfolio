'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';

export default function OriginLabs() {
  const sectionRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Typography scale and parallax movements
  const scaleText = useTransform(scrollYProgress, [0, 0.5], [0.85, 1.05]);
  const opacityText = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, 360]);

  return (
    <section
      ref={sectionRef}
      id="origin-labs"
      className="relative min-h-screen w-full flex items-center justify-center py-32 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10"
    >
      {/* Cinematic Golden Mesh Gradients */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.06)_0%,transparent_70%)] blur-[100px]" />
        <div className="absolute bottom-[20%] right-[-10%] w-[550px] h-[550px] rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.08)_0%,transparent_70%)] blur-[120px]" />
        
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px]" />
      </div>

      <div className="max-w-5xl w-full mx-auto flex flex-col items-center text-center gap-12 z-10">
        
        {/* Lab Geometric Logo (Animated SVG) */}
        <motion.div
          style={{ rotate: logoRotate }}
          className="relative w-24 h-24 flex items-center justify-center cursor-pointer"
        >
          {/* Outer circle */}
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="40"
              fill="none"
              stroke="#C6A15B"
              strokeWidth="1.5"
              strokeDasharray="10, 5, 2, 5"
              className="opacity-70"
            />
            {/* Hexagon lines */}
            <polygon
              points="50,20 76,35 76,65 50,80 24,65 24,35"
              fill="none"
              stroke="#C6A15B"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner Core */}
            <circle cx="50" cy="50" r="10" fill="#C6A15B" className="shadow-[0_0_20px_#C6A15B]" />
          </svg>
        </motion.div>

        {/* Text Container with scroll scaling */}
        <motion.div
          style={{ scale: scaleText, opacity: opacityText }}
          className="flex flex-col gap-6"
        >
          <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase">
            // Active Venture
          </span>
          <h2 className="text-4xl sm:text-6xl md:text-8xl font-bold font-display tracking-tight text-[#F5F5F7]">
            Origin Labs
          </h2>
          <p className="text-xl md:text-3xl font-display font-light text-gold tracking-wide italic">
            &ldquo;Built to Matter.&rdquo;
          </p>
          <p className="max-w-2xl mx-auto text-sm md:text-base text-luxury-gray font-sans font-light leading-relaxed">
            Origin Labs is a software engineering company I am currently building from scratch as the sole founder. By leveraging AI-augmented engineering workflows, I am single-handedly bootstrapping open-source developer toolkits, high-performance web products, and polished interfaces.
          </p>
        </motion.div>

        {/* Cinematic Button */}
        <div className="mt-6">
          <Magnetic>
            <a
              href="https://originlabs.dev"
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex items-center gap-3 bg-transparent border border-gold/40 hover:border-gold hover:bg-gold/5 text-gold px-8 py-4 rounded-full font-sans font-medium text-sm transition-all duration-300 shadow-[0_0_10px_rgba(198,161,91,0.05)] hover:shadow-[0_0_20px_rgba(198,161,91,0.2)] cursor-pointer"
            >
              Explore Origin Labs
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
