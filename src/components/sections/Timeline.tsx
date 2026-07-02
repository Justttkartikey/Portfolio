'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring, useTransform, useInView } from 'framer-motion';

interface TimelineItemProps {
  year: string;
  role: string;
  company: string;
  description: string;
  details: string[];
  index: number;
}

const milestones: Omit<TimelineItemProps, 'index'>[] = [
  {
    year: '2025 - Present',
    role: 'Founder & Lead Developer',
    company: 'Origin Labs',
    description: 'Bootstrapping a software engineering company using AI-assisted programming to construct and ship developer tools and platforms.',
    details: [
      'Orchestrate application blueprints and system designs utilizing modern web architectures (Next.js, TypeScript).',
      'Leverage advanced AI coding models to write clean boilerplate, focus on custom styling layouts, and implement security layers.',
      'Supervise database schemas (MongoDB/PostgreSQL) and construct API endpoints for solo projects.',
    ],
  },
  {
    year: '2024 - 2025',
    role: 'AI-Augmented Project Engineering',
    company: 'Self-Directed Study',
    description: 'Developing portfolio projects by leveraging LLMs as virtual pair programmers to accelerate learning, debugging, and software delivery.',
    details: [
      'Created full-stack applications with React and Node.js, using AI-driven testing to optimize logic.',
      'Translated complex ideas into detailed prompting schemes, iterating on code structure and bug resolution.',
      'Learned responsive UI systems, Git trunk workflows, and cloud deployments on Vercel and Netlify.',
    ],
  },
  {
    year: '2022 - 2024',
    role: 'Academic Foundations',
    company: 'Computer Science Study',
    description: 'Mastering software engineering fundamentals, database query structures, algorithms, and logic systems.',
    details: [
      'Studied core coursework including data structures, computer networks, and system designs.',
      'Acquired industry credentials including Oracle Certified Foundations Associate and MongoDB Basics for Students.',
      'Engineered initial command-line scripts, coursework databases, and basic web landing pages.',
    ],
  },
];

function TimelineCard({ year, role, company, description, details, index }: TimelineItemProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: '-100px' });
  const isEven = index % 2 === 0;

  return (
    <div
      ref={cardRef}
      className={`relative flex flex-col md:flex-row items-start md:items-center justify-between w-full mb-12 md:mb-20 ${
        isEven ? 'md:flex-row-reverse' : ''
      }`}
    >
      {/* Spacer to push card to correct side on desktop */}
      <div className="hidden md:block w-[45%]" />

      {/* Node indicator */}
      <div className="absolute left-0 md:left-1/2 top-4 md:top-1/2 -translate-x-[6px] md:-translate-x-1/2 -translate-y-1/2 z-20">
        <motion.div
          animate={{
            scale: isInView ? 1.25 : 1,
            backgroundColor: isInView ? '#C6A15B' : '#1A1A1C',
            borderColor: isInView ? '#C6A15B' : '#3A3A3C',
            boxShadow: isInView ? '0 0 15px #C6A15B' : 'none',
          }}
          transition={{ duration: 0.5 }}
          className="w-3.5 h-3.5 rounded-full border-2 bg-[#0B0B0C] transition-all"
        />
      </div>

      {/* Content Card (slides in) */}
      <motion.div
        initial={{ opacity: 0, x: isEven ? 80 : -80, filter: 'blur(5px)' }}
        animate={isInView ? { opacity: 1, x: 0, filter: 'blur(0px)' } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }}
        className="w-full md:w-[45%] pl-8 md:pl-0"
      >
        <div className="p-6 rounded-[20px] glass-panel hover:border-gold/30 hover:bg-white/[0.01] transition-all duration-300 relative group shadow-[0_15px_35px_rgba(0,0,0,0.3)]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
            <div className="flex flex-col">
              <span className="text-xs font-mono tracking-widest text-gold uppercase">
                {company}
              </span>
              <h4 className="text-lg font-bold font-display text-[#F5F5F7]">
                {role}
              </h4>
            </div>
            <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 text-luxury-gray max-w-fit">
              {year}
            </span>
          </div>

          <p className="text-sm text-luxury-gray font-sans font-light leading-relaxed mb-4">
            {description}
          </p>

          <ul className="flex flex-col gap-2 border-t border-white/5 pt-4">
            {details.map((detail, dIdx) => (
              <li key={dIdx} className="text-xs text-luxury-gray font-light font-sans flex items-start gap-2 leading-relaxed">
                <span className="text-gold mt-1.5 shrink-0 block w-1 h-1 rounded-full bg-gold" />
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </div>
  );
}

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll position of timeline section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 25,
    restDelta: 0.001,
  });

  return (
    <section id="experience" ref={containerRef} className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10">
      {/* Background glow */}
      <div className="absolute top-[40%] right-[10%] w-[380px] h-[380px] rounded-full bg-gold/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gold font-mono">04 // The Legacy</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F5F5F7]">
            Professional Journey
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-2" />
        </div>

        {/* Timeline wrapper */}
        <div className="relative w-full mt-12">
          {/* Vertical central tracking line */}
          <div className="absolute left-[1px] md:left-1/2 top-0 bottom-0 w-[2px] -translate-x-1/2 bg-white/5 z-10">
            <motion.div
              style={{ scaleY }}
              className="w-full h-full bg-gold origin-top shadow-[0_0_10px_#C6A15B]"
            />
          </div>

          {/* Timeline Milestones */}
          <div className="flex flex-col relative w-full">
            {milestones.map((milestone, index) => (
              <TimelineCard
                key={index}
                index={index}
                year={milestone.year}
                role={milestone.role}
                company={milestone.company}
                description={milestone.description}
                details={milestone.details}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
