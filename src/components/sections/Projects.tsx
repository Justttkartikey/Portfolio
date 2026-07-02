'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Github } from 'lucide-react';
import Image from 'next/image';
import Magnetic from '@/components/ui/Magnetic';

interface Project {
  id: string;
  title: string;
  description: string;
  problemSolved: string;
  techStack: string[];
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
}

const isProd = process.env.NODE_ENV === 'production';
const basePath = isProd ? '/Portfolio' : '';

const projectsList: Project[] = [
  {
    id: 'la-boveda',
    title: 'La Boveda',
    description: 'A zero-knowledge digital credentials vault built for high-security storage of encryption keys and sensitive files.',
    problemSolved: 'Standard managers store critical metadata on centralized servers. La Boveda implements client-side AES-GCM Web Crypto pipelines, ensuring zero unencrypted metadata leaves the local device.',
    techStack: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind', 'Web Crypto API'],
    githubUrl: 'https://github.com/Justttkartikey/La-Boveda',
    liveUrl: 'https://justttkartikey.github.io/La-Boveda/',
    imageUrl: `${basePath}/assets/laptop-setup.png`,
  },
  {
    id: 'thoughts',
    title: 'Thoughts',
    description: 'A minimalist, personal journaling application that runs on a local Node.js server to save and manage thoughts, feelings, and secret logs as JSON data.',
    problemSolved: 'Using cloud services for private journaling compromises data ownership. Thoughts utilizes an offline-first architecture, storing logs in LocalStorage with a lightweight local Node.js & Express backend that writes entries to a local JSON file for backups.',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Node.js', 'Express', 'Local Storage'],
    githubUrl: 'https://github.com/Justttkartikey/Thoughts',
    liveUrl: 'https://justttkartikey.github.io/Thoughts/',
    imageUrl: `${basePath}/assets/thoughts-preview.png`,
  },
];

function ProjectCard({ project }: { project: Project }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;

    // Relative coordinates
    const relX = x - box.width / 2;
    const relY = y - box.height / 2;

    // Scale rotations (max 7 degrees)
    const rotateX = -(relY / (box.height / 2)) * 7;
    const rotateY = (relX / (box.width / 2)) * 7;

    setTilt({ x: rotateX, y: rotateY });

    // Glare position percentage
    const glareX = (x / box.width) * 100;
    const glareY = (y / box.height) * 100;
    setGlarePos({ x: glareX, y: glareY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlarePos({ x: 50, y: 50 });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.8 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out, box-shadow 0.3s ease',
        transformStyle: 'preserve-3d',
      }}
      className="group relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 rounded-[24px] glass-panel hover:border-gold/30 hover:bg-white/[0.01] transition-all duration-500 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] hover:shadow-[0_25px_60px_rgba(198,161,91,0.05)] cursor-default"
    >
      {/* Glare Reflection overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10 transition-opacity duration-300 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.08) 0%, transparent 60%)`,
        }}
      />

      {/* Left: Project Visuals (6 columns) */}
      <div style={{ transform: 'translateZ(20px)' }} className="lg:col-span-6 overflow-hidden rounded-[18px] relative aspect-video w-full border border-white/5 group-hover:border-gold/20 transition-all duration-500">
        <Image
          src={project.imageUrl}
          alt={project.title}
          fill
          className="object-cover group-hover:scale-[1.03] transition-transform duration-700 ease-out"
          sizes="(max-w-1024px) 100vw, 600px"
        />

        {/* Soft Gold overlay overlay */}
        <div className="absolute inset-0 bg-gold/5 mix-blend-overlay pointer-events-none" />
      </div>

      {/* Right: Project Specs (6 columns) */}
      <div style={{ transform: 'translateZ(30px)' }} className="lg:col-span-6 flex flex-col justify-between gap-6">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl md:text-3xl font-bold font-display tracking-tight text-[#F5F5F7] group-hover:text-gold transition-colors">
              {project.title}
            </h3>
            <span className="text-[10px] uppercase font-mono tracking-widest text-gold/60">
              Featured Build
            </span>
          </div>

          <p className="text-sm md:text-base text-luxury-gray font-sans font-light leading-relaxed">
            {project.description}
          </p>

          <div className="p-4 rounded-[12px] bg-white/[0.02] border border-white/5 flex flex-col gap-2">
            <span className="text-[10px] uppercase font-mono tracking-widest text-gold font-semibold">
              The Challenge
            </span>
            <p className="text-xs text-luxury-gray leading-relaxed font-sans font-light">
              {project.problemSolved}
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* Tech Badges */}
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-[10px] font-mono tracking-widest px-3 py-1 rounded-full bg-white/[0.03] border border-white/5 text-[#F5F5F7] group-hover:border-gold/10 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 mt-2">
            <Magnetic>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-black bg-gold hover:bg-gold-hover px-5 py-2.5 rounded-full font-medium transition-all shadow-[0_4px_12px_rgba(198,161,91,0.2)] hover:shadow-[0_4px_20px_rgba(198,161,91,0.4)]"
              >
                Launch Demo
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </Magnetic>

            <Magnetic>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-mono tracking-widest uppercase text-luxury-gray hover:text-[#F5F5F7] px-4 py-2.5 rounded-full border border-white/10 hover:border-white/20 transition-all"
              >
                Source Code
                <Github className="w-3.5 h-3.5" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10">
      {/* Background decoration */}
      <div className="absolute top-[10%] left-[10%] w-[350px] h-[350px] rounded-full bg-gold/3 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gold font-mono">03 // The Artifacts</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F5F5F7]">
            Featured Projects
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-2" />
        </div>

        {/* Project List */}
        <div className="flex flex-col gap-12">
          {projectsList.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
