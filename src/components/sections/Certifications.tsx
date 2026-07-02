'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';

interface Certification {
  title: string;
  issuer: string;
  date: string;
  credentialId?: string;
  url?: string;
}

const certificationsList: Certification[] = [
  {
    title: 'MongoDB Basics for Students',
    issuer: 'MongoDB',
    date: 'Aug 2025',
    credentialId: '',
    url: 'https://www.credly.com/badges/fae9d5ce-fecf-4a9c-8ac5-644fb8bde57b',
  },
  {
    title: 'Oracle Certified Foundations Associate',
    issuer: 'Oracle',
    date: 'Sept 2025',
    credentialId: '102717089OCI25FNDCFA',
    url: '',
  },
  {
    title: 'Cybersecurity Fundamentals',
    issuer: 'IBM SkillsBuild',
    date: 'Feb 2026',
    credentialId: '',
    url: ' https://www.credly.com/badges/3be94459-82b9-4512-ae44-2eda090ebc2d',
  },
];

function CertCard({ cert }: { cert: Certification }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative p-6 rounded-[22px] glass-panel hover:border-gold/30 hover:bg-white/[0.01] transition-all duration-500 cursor-default flex flex-col justify-between gap-6 shadow-[0_12px_30px_rgba(0,0,0,0.2)] hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(198,161,91,0.06)] overflow-hidden"
    >
      {/* Glare effect */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out pointer-events-none" />

      {/* Card Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="p-3.5 rounded-xl bg-gold/10 border border-gold/20 text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-500">
          <Award className="w-6 h-6" />
        </div>
        {cert.url && cert.url.trim() !== '' && (
          <a
            href={cert.url.trim()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-luxury-gray hover:text-gold transition-colors p-1"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-col gap-2">
        <span className="text-[10px] uppercase font-mono tracking-widest text-gold">
          {cert.issuer}
        </span>
        <h4 className="text-lg font-bold font-display text-[#F5F5F7] group-hover:text-gold transition-colors leading-snug">
          {cert.title}
        </h4>
      </div>

      {/* Card Footer */}
      <div className="flex items-center justify-between border-t border-white/5 pt-4 text-[10px] font-mono tracking-widest text-luxury-gray">
        {cert.credentialId && cert.credentialId.trim() !== '' ? (
          <span>ID: {cert.credentialId.trim()}</span>
        ) : (
          <span />
        )}
        <span>{cert.date}</span>
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section id="certifications" className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10">
      {/* Subtle bottom-right lighting */}
      <div className="absolute bottom-[20%] right-[5%] w-[320px] h-[320px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gold font-mono">05 // The Credentials</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F5F5F7]">
            Professional Certifications
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-2" />
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificationsList.map((cert) => (
            <CertCard key={cert.title} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
