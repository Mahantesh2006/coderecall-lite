'use client';

import React, { useRef, useState, useCallback } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glowColor?: string;
  topBorderColor?: string;
  maxTilt?: number;
}

export default function TiltCard({
  children,
  className = '',
  style,
  glowColor = 'rgba(99, 102, 241, 0.15)',
  topBorderColor,
  maxTilt = 4,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [transform, setTransform] = useState('');
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -maxTilt;
    const rotateY = ((x - centerX) / centerX) * maxTilt;

    setTransform(`perspective(800px) rotateX(${rotateX.toFixed(1)}deg) rotateY(${rotateY.toFixed(1)}deg) translateY(-2px)`);
    setGlarePos({
      x: (x / rect.width) * 100,
      y: (y / rect.height) * 100,
      opacity: 0.08,
    });
  }, [maxTilt]);

  const handleMouseLeave = useCallback(() => {
    setTransform('');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.2s ease',
        borderTop: topBorderColor ? `2px solid ${topBorderColor}` : undefined,
        ...style,
      }}
      className={`relative overflow-hidden rounded-2xl bg-slate-900/75 border border-white/[0.08] backdrop-blur-xl transition-all duration-200 shadow-[0_10px_30px_rgba(0,0,0,0.4)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.6)] ${className}`}
    >
      {/* Specular Dynamic Glare Light Overlay - Always Behind Content */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-0"
        style={{
          opacity: glarePos.opacity,
          background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(255,255,255,0.12) 0%, transparent 60%)`,
        }}
      />

      {/* Ambient Color Glow - Behind Content */}
      <div
        className="pointer-events-none absolute -top-10 -right-10 w-32 h-32 rounded-full blur-2xl transition-opacity duration-300 z-0"
        style={{ background: glowColor }}
      />

      {/* Content - Always on Top (z-10) so it NEVER disappears on hover */}
      <div className="relative z-10 h-full flex flex-col justify-between select-none">
        {children}
      </div>
    </div>
  );
}

