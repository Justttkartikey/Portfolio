'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import Image from 'next/image';

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/Portfolio' : '';

export default function About() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Calculate rotation: max 15 degrees
    const rotateX = -(y / (box.height / 2)) * 15;
    const rotateY = (x / (box.width / 2)) * 15;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const stats = [
    { value: 10, suffix: '+', label: 'Completed Projects' },
    { value: 15, suffix: '+', label: 'Core Technologies' },
    { value: 8, suffix: '+', label: 'Certifications' },
    { value: 3, suffix: '+', label: 'Years Coding' },
  ];

  return (
    <section id="about" className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10">
      {/* Background decoration */}
      <div className="absolute top-[30%] right-[5%] w-[450px] h-[450px] rounded-full bg-gold/5 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gold font-mono">01 // The Architect</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F5F5F7]">
            Crafting Digital Ecosystems
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-2" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Side: Tilt Photo and Mesh */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            
            {/* Animated Gradient Mesh behind the card */}
            <div className="absolute w-[110%] h-[110%] pointer-events-none overflow-hidden">
              <div className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full bg-gold/8 blur-[80px] animate-[pulse_6s_infinite_ease-in-out]" />
              <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-white/3 blur-[90px] animate-[pulse_8s_infinite_ease-in-out_1s]" />
            </div>

            {/* 3D Tilt Card wrapper */}
            <div
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              style={{
                transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                transition: 'transform 0.15s ease-out',
                transformStyle: 'preserve-3d',
              }}
              className="relative w-full max-w-[380px] aspect-[4/5] rounded-[24px] glass-panel-glow p-4 cursor-pointer overflow-hidden group shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
            >
              <div className="w-full h-full rounded-[18px] overflow-hidden relative" style={{ transform: 'translateZ(25px)' }}>
                <Image
                  src={`${basePath}/assets/profile.jpg`}
                  alt="Kartikey Portrait"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 ease-out"
                  sizes="(max-w-700px) 100vw, 380px"
                  priority
                />
                
                {/* Gloss reflection shimmer */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right Side: Copy & Stats */}
          <div className="lg:col-span-7 flex flex-col gap-10">
            <div className="flex flex-col gap-6 text-[#A1A1AA] font-sans font-light text-base md:text-lg leading-relaxed">
              <p>
                Hello, I&apos;m Kartikey. I specialize in designing and engineering high-impact web ecosystems. By blending engineering principles with premium visual experiences, my goal is to build products that not only function beautifully but feel premium.
              </p>
              <p>
                As a modern developer, I actively embrace AI-augmented software engineering. By partnering with AI coding assistants, I accelerate bootstrapping and boilerplate tasks, allowing me to focus on architecture, custom styling, database design, and high-fidelity microinteractions. This approach empowers a solo builder to prototype and ship products at the speed of an entire team.
              </p>
              <p>
                Currently exploring advanced 3D interfaces, database scalability, and web animations. I believe that every detail, down to a single particle transition or layout alignment, represents a commitment to craftsmanship and honesty.
              </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 md:gap-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="p-6 rounded-[18px] glass-panel flex flex-col gap-2 hover:border-gold/30 hover:bg-white/[0.02] transition-all duration-300 interactive-card"
                >
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  <span className="text-xs uppercase tracking-widest text-luxury-gray font-sans">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
