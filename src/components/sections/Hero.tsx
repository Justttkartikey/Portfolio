'use client';

import { motion } from 'framer-motion';
import Magnetic from '@/components/ui/Magnetic';
import { ArrowUpRight } from 'lucide-react';

export default function Hero() {
  const containerVariants = {
    initial: {},
    animate: {
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    initial: { opacity: 0, y: 30, filter: 'blur(8px)' },
    animate: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { duration: 0.85, ease: [0.215, 0.61, 0.355, 1] as const },
    },
  };

  const handleScrollToProjects = () => {
    const section = document.getElementById('projects');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollToContact = () => {
    const section = document.getElementById('contact');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-6 md:px-12 lg:px-24 overflow-hidden bg-transparent z-10">
      {/* Decorative background glow */}
      <div className="absolute top-[20%] left-[10%] w-[350px] h-[350px] rounded-full bg-gold/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[10%] w-[400px] h-[400px] rounded-full bg-gold/3 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl w-full relative z-10 mt-8 pointer-events-none">
        {/* Left Side: Cinematic Copy */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="max-w-2xl lg:max-w-3xl flex flex-col justify-center text-left pointer-events-none"
        >
          {/* Logo Brand Icon */}
          <motion.div variants={itemVariants} className="mb-8 pointer-events-auto">
            <span className="text-5xl md:text-7xl font-bold font-display text-gold tracking-tighter block hover:text-[#D7B36C] transition-colors cursor-pointer w-fit select-none">
              K.
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-7xl font-bold font-display tracking-tight text-[#F5F5F7] leading-[1.05] pointer-events-auto"
          >
            Software Engineer <br />
            <span className="text-gold text-glow">Product Builder</span>
          </motion.h1>

          {/* Subheading Description */}
          <motion.p
            variants={itemVariants}
            className="mt-6 text-base md:text-lg text-[#A1A1AA] max-w-xl font-sans font-light leading-relaxed pointer-events-auto"
          >
            Building high-performance, cinematic, and functional products that solve meaningful problems. Focused on craft, engineering, and visual elegance.
          </motion.p>

          {/* Action CTAs */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap gap-5 items-center pointer-events-auto"
          >
            <Magnetic>
              <button
                onClick={handleScrollToProjects}
                className="group relative flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-black px-8 py-4 rounded-full font-sans font-medium text-sm transition-all duration-300 shadow-[0_0_15px_rgba(198,161,91,0.25)] hover:shadow-[0_0_25px_rgba(198,161,91,0.5)] cursor-pointer"
              >
                View Projects
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </Magnetic>

            <Magnetic>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleScrollToContact();
                }}
                className="relative flex items-center justify-center px-8 py-4 rounded-full border border-white/10 hover:border-gold/50 text-[#F5F5F7] hover:text-gold font-sans font-medium text-sm transition-colors duration-300 cursor-pointer pointer-events-auto"
              >
                Contact Me
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
