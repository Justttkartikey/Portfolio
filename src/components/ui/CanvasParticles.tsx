'use client';

import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  ovx: number;
  ovy: number;
  orbitDir: number; // 1 = clockwise, -1 = counter-clockwise
  orbitSpeed: number;
}

export default function CanvasParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Particle[] = [];
    const particleCount = 80;
    const connectionDistance = 120;

    const mouse = {
      x: 0,
      y: 0,
      active: false,
      isStopped: false,
      stopTimer: null as any,
      stoppedX: 0,
      stoppedY: 0,
    };

    const createBlast = (bx: number, by: number) => {
      // Push the ACTUAL particles away from the blast center (organic blast)
      particles.forEach((p) => {
        const dx = p.x - bx;
        const dy = p.y - by;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 90) {
          // Gentle push force
          const force = (90 - dist) * 0.05;
          p.vx = (dx / (dist || 1)) * force;
          p.vy = (dy / (dist || 1)) * force;
        }
      });
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        const vx = (Math.random() - 0.5) * 0.06; // Extremely slow baseline floating movement
        const vy = (Math.random() - 0.5) * 0.06;
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          vx: vx,
          vy: vy,
          radius: Math.random() * 2.2 + 1.0, // Baseline particles slightly larger
          ovx: vx,
          ovy: vy,
          orbitDir: Math.random() > 0.5 ? 1 : -1, // Random direction for orbital swirling
          orbitSpeed: Math.random() * 0.015 + 0.015, // Extremely slow orbit speed
        });
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (mouse.isStopped) {
        createBlast(mouse.stoppedX, mouse.stoppedY);
        mouse.isStopped = false;
      }

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;

      if (mouse.stopTimer) clearTimeout(mouse.stopTimer);
      mouse.stopTimer = setTimeout(() => {
        mouse.isStopped = true;
        mouse.stoppedX = mouse.x;
        mouse.stoppedY = mouse.y;
      }, 500); // 500ms of inactivity triggers stop
    };

    const handleMouseLeave = () => {
      if (mouse.isStopped) {
        createBlast(mouse.stoppedX, mouse.stoppedY);
        mouse.isStopped = false;
      }
      mouse.active = false;
      if (mouse.stopTimer) clearTimeout(mouse.stopTimer);
    };

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    resizeCanvas();

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Prepare particles with their squared distance from mouse
      const particlesWithDistance = particles.map((p, index) => {
        let distSq = Infinity;
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          distSq = dx * dx + dy * dy;
        }
        return { particle: p, distSq, index };
      });

      // Sort particles by squared distance (ascending) if mouse is active
      if (mouse.active) {
        particlesWithDistance.sort((a, b) => a.distSq - b.distSq);
      }

      // Track indices of the 20 closest particles when cursor is stopped
      const closestIndices = new Set<number>();
      if (mouse.active && mouse.isStopped) {
        for (let i = 0; i < Math.min(20, particlesWithDistance.length); i++) {
          closestIndices.add(particlesWithDistance[i].index);
        }
      }

      // Draw and update main particles
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;

        // Smoothly decay velocity back to base floating velocity (slow and gradual return)
        p.vx += (p.ovx - p.vx) * 0.015;
        p.vy += (p.ovy - p.vy) * 0.015;

        // Boundary checks with bounce
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        // Mouse interaction
        if (mouse.active) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const distSq = dx * dx + dy * dy;

          // If this is one of the closest 20 particles and cursor has stopped
          if (closestIndices.has(idx)) {
            const dist = Math.sqrt(distSq);
            // Attraction (pulls them towards cursor - very slow and gentle)
            let pullFactor = 0.04;
            if (dist < 35) {
              pullFactor = -0.04; // Gentle repel to maintain orbit circle close to cursor
            }
            p.vx += (dx / (dist || 1)) * pullFactor;
            p.vy += (dy / (dist || 1)) * pullFactor;

            // Swirl orbit force (uses pre-assigned random direction clockwise/counter-clockwise)
            const swirl = p.orbitSpeed;
            if (p.orbitDir === 1) {
              p.vx += (-dy / (dist || 1)) * swirl;
              p.vy += (dx / (dist || 1)) * swirl;
            } else {
              p.vx += (dy / (dist || 1)) * swirl;
              p.vy += (-dx / (dist || 1)) * swirl;
            }

            // Draw line connection to the cursor (fainter, thinner, shorter lines)
            const maxLinkageDistance = 75; // Linkage lines are much shorter (very small web)
            if (dist < maxLinkageDistance) {
              const linkageAlpha = (1 - dist / maxLinkageDistance) * 0.65; // High visibility
              ctx.beginPath();
              ctx.moveTo(mouse.x, mouse.y);
              ctx.lineTo(p.x, p.y);
              ctx.strokeStyle = `rgba(198, 161, 91, ${linkageAlpha})`;
              ctx.lineWidth = 0.90; // Clearly visible line thickness
              ctx.stroke();
            }
          } else {
            // Normal particle: very subtle attraction if nearby (150 * 150 = 22500)
            if (distSq < 22500) {
              const dist = Math.sqrt(distSq);
              p.vx += (dx / (dist || 1)) * 0.005;
              p.vy += (dy / (dist || 1)) * 0.005;
            }
          }
        }

        // Render the particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(198, 161, 91, 0.45)';
        ctx.fill();

        // Connect lines between neighboring particles
        const limitSq = connectionDistance * connectionDistance;
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const distSq = dx * dx + dy * dy;

          if (distSq < limitSq) {
            const dist = Math.sqrt(distSq);
            const alpha = (1 - dist / connectionDistance) * 0.12;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(198, 161, 91, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationId);
      if (mouse.stopTimer) clearTimeout(mouse.stopTimer);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-[1] opacity-50"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}
