'use client';

import React, { useRef, useEffect } from 'react';

interface ZeroGravityParticleEngineProps {
  enabled?: boolean;
  recallScore?: number;
  runtimeMs?: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  alpha: number;
  color: string;
  orbitRadius: number;
  orbitAngle: number;
  orbitSpeed: number;
  orbitEccentricity: number;
  orbitTilt: number;
  isOrbital: boolean;
}

export default function ZeroGravityParticleEngine({
  enabled = true,
  recallScore = 88,
  runtimeMs = 45,
}: ZeroGravityParticleEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animRef = useRef<number | null>(null);
  const mousePos = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });

  // Speed and calm factor driven by performance data (high score/low runtime = serene calm flow)
  const speedFactor = Math.max(0.4, Math.min(2.0, runtimeMs ? (runtimeMs / 40) : 1.0));
  const scoreCalmMultiplier = recallScore >= 80 ? 0.8 : 1.3;
  const effectiveSpeed = speedFactor * scoreCalmMultiplier;

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY, active: true };
    };

    const handleMouseLeave = () => {
      mousePos.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Color palette matching the Anti-Gravity Kinetic Data Field
    const colors = [
      'rgba(6, 182, 212,',   // Cyan
      'rgba(56, 189, 248,',  // Sky
      'rgba(168, 85, 247,',  // Violet
      'rgba(248, 250, 252,', // Crisp Silver-White
      'rgba(99, 102, 241,',  // Indigo
    ];

    const particleCount = Math.min(Math.floor((width * height) / 1800), 1200);
    const particles: Particle[] = [];

    const cx = width / 2;
    const cy = height * 0.32; // Centered near the icosahedron core

    for (let i = 0; i < particleCount; i++) {
      const isOrbital = i % 3 === 0;
      const color = colors[i % colors.length];
      const orbitRadius = 140 + Math.random() * 320;
      const orbitAngle = Math.random() * Math.PI * 2;
      const orbitSpeed = (0.003 + Math.random() * 0.006) * (i % 2 === 0 ? 1 : -1);
      const orbitEccentricity = 0.35 + Math.random() * 0.2; // Elliptical zero-g rings
      const orbitTilt = -0.22 + (Math.random() - 0.5) * 0.15;

      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35 - 0.08, // Subtle upward zero-g levitation
        size: Math.random() * 1.8 + 0.6,
        baseAlpha: Math.random() * 0.6 + 0.2,
        alpha: Math.random() * 0.6 + 0.2,
        color,
        orbitRadius,
        orbitAngle,
        orbitSpeed,
        orbitEccentricity,
        orbitTilt,
        isOrbital,
      });
    }

    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, width, height);

      const coreX = width / 2;
      const coreY = height * 0.32;

      // Draw faint kinetic orbital ring guides
      ctx.save();
      ctx.translate(coreX, coreY);
      ctx.rotate(-0.22);
      ctx.beginPath();
      ctx.ellipse(0, 0, 260, 90, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.04)';
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(0, 0, 380, 130, 0, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(168, 85, 247, 0.03)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.restore();

      // Render each weightless particle
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (p.isOrbital) {
          // Orbital motion around the central mesh core
          p.orbitAngle += p.orbitSpeed * effectiveSpeed;
          const rx = p.orbitRadius * Math.cos(p.orbitAngle);
          const ry = p.orbitRadius * p.orbitEccentricity * Math.sin(p.orbitAngle);

          // Rotate by orbitTilt for isometric perspective
          const cosT = Math.cos(p.orbitTilt);
          const sinT = Math.sin(p.orbitTilt);
          const rotX = rx * cosT - ry * sinT;
          const rotY = rx * sinT + ry * cosT;

          p.x = coreX + rotX;
          p.y = coreY + rotY + Math.sin(frame * 0.02 + i) * 3; // Zero-g undulation
        } else {
          // Free zero-g kinetic drift
          p.x += p.vx * effectiveSpeed;
          p.y += p.vy * effectiveSpeed;

          // Wrap edges smoothly
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;
          if (p.y < -20) p.y = height + 20;
          if (p.y > height + 20) p.y = -20;

          // Subtle anti-gravity repulsion from cursor
          if (mousePos.current.active) {
            const dx = p.x - mousePos.current.x;
            const dy = p.y - mousePos.current.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120 && dist > 1) {
              const force = (120 - dist) / 120 * 0.8;
              p.x += (dx / dist) * force;
              p.y += (dy / dist) * force;
            }
          }
        }

        // Draw particle dot with soft glow
        const flicker = Math.sin(frame * 0.04 + i) * 0.15 + 0.85;
        const currentAlpha = p.alpha * flicker;

        ctx.fillStyle = `${p.color} ${currentAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        // Extra halo for slightly larger cyan/white particles
        if (p.size > 1.4 && currentAlpha > 0.4) {
          ctx.fillStyle = `${p.color} ${currentAlpha * 0.25})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      animRef.current = requestAnimationFrame(render);
    };

    animRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [enabled, effectiveSpeed]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0 transition-opacity duration-700 ease-in-out"
      style={{ pointerEvents: 'none' }}
    />
  );
}
