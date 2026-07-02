'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import Magnetic from '@/components/ui/Magnetic';
import confetti from 'canvas-confetti';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
}

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    // Trigger Success Confetti explosion
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C6A15B', '#ffffff', '#1A1A1C'],
    });

    setIsSubmitted(true);
    setFormState({ name: '', email: '', message: '' });
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  // Section Canvas Effect (accelerates on input focus)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let particles: Particle[] = [];
    const count = 45;

    const resize = () => {
      canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
      canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
      init();
    };

    const init = () => {
      particles = [];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: (Math.random() - 0.5) * (isFocused ? 1.5 : 0.4),
          vy: (Math.random() - 0.5) * (isFocused ? 1.5 : 0.4),
        });
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const lineDist = isFocused ? 150 : 90;
      const baseAlpha = isFocused ? 0.25 : 0.1;

      particles.forEach((p, idx) => {
        // Accelerate drift on focus
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, isFocused ? 2 : 1, 0, Math.PI * 2);
        ctx.fillStyle = isFocused ? 'rgba(198, 161, 91, 0.6)' : 'rgba(198, 161, 91, 0.25)';
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < lineDist) {
            const alpha = (1 - dist / lineDist) * baseAlpha;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(198, 161, 91, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animId);
    };
  }, [isFocused]);

  const socialLinks = [
    { name: 'GitHub', icon: <Github className="w-5 h-5" />, href: 'https://github.com/Justttkartikey' },
    { name: 'LinkedIn', icon: <Linkedin className="w-5 h-5" />, href: 'https://www.linkedin.com/in/kartikey-sharma-559053291/' },
  ];

  return (
    <section id="contact" className="relative min-h-screen w-full py-24 px-6 md:px-12 lg:px-24 bg-transparent overflow-hidden z-10 flex items-center justify-center">
      {/* Background Section Canvas */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
        <canvas ref={canvasRef} className="w-full h-full" />
      </div>

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
        {/* Left Side: Contact Info */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-12">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-gold font-mono">07 // The Portal</span>
              <h2 className="text-3xl md:text-5xl font-bold font-display tracking-tight text-[#F5F5F7]">
                Connect
              </h2>
              <div className="w-16 h-[2px] bg-gold mt-2" />
            </div>

            <p className="text-sm md:text-base text-luxury-gray font-sans font-light leading-relaxed max-w-md">
              Have an interesting project, architectural design, or strategic request? Feel free to reach out to coordinate a session.
            </p>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-6 text-[#F5F5F7] font-sans font-light">
            <div className="flex items-center gap-4 group">
              <div className="p-3.5 rounded-full bg-white/[0.02] border border-white/5 text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-500">
                <Mail className="w-5 h-5" />
              </div>
              <a href="mailto:sharma.k2004@gmail.com" className="text-sm md:text-base hover:text-gold transition-colors">
                sharma.k2004@gmail.com
              </a>
            </div>

            <div className="flex items-center gap-4">
              <div className="p-3.5 rounded-full bg-white/[0.02] border border-white/5 text-gold">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-sm md:text-base text-luxury-gray">
                Jaipur, Rajasthan
              </span>
            </div>
          </div>

          {/* Socials Grid */}
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <Magnetic key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-12 h-12 rounded-full border border-white/10 hover:border-gold/50 text-[#F5F5F7] hover:text-gold transition-colors duration-300 bg-white/[0.01]"
                >
                  {social.icon}
                </a>
              </Magnetic>
            ))}
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7">
          <div className="p-8 md:p-10 rounded-[28px] glass-panel border border-white/5 relative overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)]">

            <form onSubmit={handleSubmit} className="flex flex-col gap-8 relative z-10">
              {/* Name Input */}
              <div className="flex flex-col gap-2 relative group">
                <label className="text-xs uppercase font-mono tracking-widest text-gold font-semibold">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formState.name}
                  onChange={handleChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  required
                  placeholder="John Doe"
                  className="w-full bg-transparent border-b border-white/10 focus:border-gold py-3 text-sm text-[#F5F5F7] focus:outline-none transition-colors duration-300 font-sans font-light placeholder:text-white/10"
                />
              </div>

              {/* Email Input */}
              <div className="flex flex-col gap-2 relative group">
                <label className="text-xs uppercase font-mono tracking-widest text-gold font-semibold">
                  Email Address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formState.email}
                  onChange={handleChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  required
                  placeholder="john@example.com"
                  className="w-full bg-transparent border-b border-white/10 focus:border-gold py-3 text-sm text-[#F5F5F7] focus:outline-none transition-colors duration-300 font-sans font-light placeholder:text-white/10"
                />
              </div>

              {/* Message Input */}
              <div className="flex flex-col gap-2 relative group">
                <label className="text-xs uppercase font-mono tracking-widest text-gold font-semibold">
                  Message
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formState.message}
                  onChange={handleChange}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  required
                  placeholder="Hi Kartikey, I would like to discuss..."
                  className="w-full bg-transparent border-b border-white/10 focus:border-gold py-3 text-sm text-[#F5F5F7] focus:outline-none transition-colors duration-300 font-sans font-light resize-none placeholder:text-white/10"
                />
              </div>

              {/* Form submit button */}
              <div className="mt-4">
                <Magnetic>
                  <button
                    type="submit"
                    className="group relative flex items-center justify-center gap-2 bg-gold hover:bg-gold-hover text-black px-8 py-4 rounded-full font-sans font-semibold text-sm transition-all duration-300 shadow-[0_4px_15px_rgba(198,161,91,0.2)] hover:shadow-[0_4px_25px_rgba(198,161,91,0.4)] cursor-pointer"
                  >
                    {isSubmitted ? 'Message Sent' : 'Send Message'}
                    <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </Magnetic>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
