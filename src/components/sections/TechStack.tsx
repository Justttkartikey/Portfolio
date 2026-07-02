'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Technology {
  name: string;
  description: string;
  level: string; // e.g., 'Expert', 'Advanced'
}

type CategoryName = 'Frontend' | 'Backend' | 'Databases' | 'Cybersecurity' | 'Tools';

const techGroups: Record<CategoryName, Technology[]> = {
  Frontend: [
    { name: 'Next.js 15 & 16', description: 'App router architecture, server components, and performance optimizations.', level: 'Expert' },
    { name: 'React 19', description: 'Advanced state management, concurrency, hooks, and compiler optimization.', level: 'Expert' },
    { name: 'TypeScript', description: 'Strict typing structures, advanced decorators, interfaces, and compiler configurations.', level: 'Expert' },
    { name: 'Tailwind CSS', description: 'Utility-first design, fluid systems, and custom theme layouts.', level: 'Expert' },
    { name: 'Three.js / R3F', description: 'Procedural generation, physics, custom GLSL shaders, and interactive 3D structures.', level: 'Advanced' },
    { name: 'GSAP & Framer Motion', description: 'Orchestrating complex, high-performance scroll triggers and physics springs.', level: 'Expert' },
  ],
  Backend: [
    { name: 'Node.js & Express', description: 'Asynchronous event-driven structures, APIs, and microservice configurations.', level: 'Expert' },
    { name: 'Go (Golang)', description: 'Concurrent workers, network pipelines, and ultra-high efficiency microservices.', level: 'Advanced' },
    { name: 'Python (FastAPI)', description: 'Machine learning service endpoints, RESTful frameworks, and data modeling pipelines.', level: 'Advanced' },
  ],
  Databases: [
    { name: 'PostgreSQL', description: 'Relational data structures, complex query indexing, performance tuning, and schema builds.', level: 'Expert' },
    { name: 'MongoDB', description: 'Flexible NoSQL models, horizontal clustering, aggregate pipelines, and scaling.', level: 'Expert' },
    { name: 'Redis', description: 'In-memory caching pipelines, pub-sub messaging clusters, and session storage keying.', level: 'Advanced' },
    { name: 'Prisma / ORMs', description: 'Declarative schema mapping, type-safe queries, migration controls, and optimization.', level: 'Expert' },
  ],
  Cybersecurity: [
    { name: 'JWT & Auth0', description: 'Secure token authentication, stateless session cookies, and validation middleware.', level: 'Expert' },
    { name: 'Cryptography', description: 'Symmetric/asymmetric encryption methods, hash structures (bcrypt, Argon2), and data protection.', level: 'Advanced' },
    { name: 'OAuth 2.0 / OpenID', description: 'Federated identity authentication flow schemes, scopes, and third-party API keys.', level: 'Expert' },
  ],
  Tools: [
    { name: 'Git & GitHub', description: 'Trunk-based branch logic, actions, continuous integration pipelines, and hooks.', level: 'Expert' },
    { name: 'Docker', description: 'Containerized environments, image building, volumes, network routing, and composing.', level: 'Advanced' },
    { name: 'AWS (S3 / EC2)', description: 'Cloud infrastructure hosting, bucket policies, CDN distributions, and scaling.', level: 'Advanced' },
    { name: 'Vercel / Netlify', description: 'Serverless deployment pipelines, edge functions, and routing configurations.', level: 'Expert' },
  ],
};

function TechCard({ name, description, level }: Technology) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Max 10 degree tilt
    const rotateX = -(y / (box.height / 2)) * 10;
    const rotateY = (x / (box.width / 2)) * 10;
    
    setTilt({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(800px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
        transformStyle: 'preserve-3d',
      }}
      className="p-6 rounded-[20px] glass-panel hover:border-gold/30 hover:bg-white/[0.01] flex flex-col justify-between gap-4 cursor-default relative group transition-all duration-300 min-h-[160px] shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_20px_40px_rgba(198,161,91,0.05)]"
    >
      {/* Radial Hover Glow */}
      <div className="absolute inset-0 rounded-[20px] bg-[radial-gradient(circle_at_var(--x,50%)_var(--y,50%),rgba(198,161,91,0.05)_0%,transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div style={{ transform: 'translateZ(20px)' }} className="flex flex-col gap-2">
        <div className="flex items-center justify-between">
          <h4 className="text-lg font-bold font-display text-[#F5F5F7] group-hover:text-gold transition-colors">
            {name}
          </h4>
          <span className="text-[10px] uppercase font-mono tracking-widest px-2.5 py-0.5 rounded-full bg-gold/10 text-gold border border-gold/20">
            {level}
          </span>
        </div>
        <p className="text-xs md:text-sm text-luxury-gray font-light leading-relaxed">
          {description}
        </p>
      </div>
    </motion.div>
  );
}

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState<CategoryName>('Frontend');
  const categories: CategoryName[] = ['Frontend', 'Backend', 'Databases', 'Cybersecurity', 'Tools'];

  return (
    <section id="tech-stack" className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10">
      {/* Background radial highlight */}
      <div className="absolute bottom-[10%] left-[5%] w-[400px] h-[400px] rounded-full bg-gold/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-widest text-gold font-mono">02 // The Capabilities</span>
          <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F5F5F7]">
            Core Tech Stack
          </h2>
          <div className="w-16 h-[2px] bg-gold mt-2" />
        </div>

        {/* Categories Menu & Cards Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side Menu */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setActiveCategory(category)}
                  className="group flex items-center justify-between text-left p-4 rounded-xl transition-all duration-300 relative overflow-hidden cursor-pointer"
                >
                  <span className={`text-lg md:text-xl font-bold font-display tracking-tight transition-colors duration-300 z-10 ${
                    isActive ? 'text-gold text-glow' : 'text-luxury-gray group-hover:text-[#F5F5F7]'
                  }`}>
                    {category}
                  </span>

                  {/* Active Indicator Line */}
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold shadow-[0_0_10px_#C6A15B]"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                  
                  {/* Hover background */}
                  <div className="absolute inset-0 bg-white/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
              );
            })}
          </div>

          {/* Right Side Cards Grid */}
          <div className="lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="grid grid-cols-1 sm:grid-cols-2 gap-6"
              >
                {techGroups[activeCategory].map((tech) => (
                  <TechCard
                    key={tech.name}
                    name={tech.name}
                    description={tech.description}
                    level={tech.level}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
