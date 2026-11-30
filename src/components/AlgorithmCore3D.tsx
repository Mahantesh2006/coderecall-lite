'use client';

import React, { useRef, useEffect, useCallback } from 'react';

interface AlgorithmCore3DProps {
  dueCount?: number;
  totalSolved?: number;
  activePatternsCount?: number;
  onTopicClick?: (topic: string) => void;
}

interface BadgeHitBox {
  name: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

interface VertexHitCircle {
  name: string;
  cx: number;
  cy: number;
  r: number;
  color: string;
}

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface NodeBadge {
  name: string;
  vertexIndex: number;
  side: 'left' | 'right';
  offsetX: number;
  offsetY: number;
  color: string;
}

export default function AlgorithmCore3D({
  dueCount = 0,
  totalSolved = 37,
  activePatternsCount = 18,
  onTopicClick,
}: AlgorithmCore3DProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const rotX = useRef(0.25);
  const rotY = useRef(0.5);
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });
  const animId = useRef<number | null>(null);
  const isVisible = useRef(true);
  const hasDragged = useRef(false);

  // Live hit targets updated every frame
  const badgeHitBoxes = useRef<BadgeHitBox[]>([]);
  const vertexHitCircles = useRef<VertexHitCircle[]>([]);
  const hoveredBadge = useRef<string | null>(null);

  // Golden ratio for Icosahedron
  const phi = (1 + Math.sqrt(5)) / 2;
  const baseVertices: Point3D[] = [
    { x: -1, y:  phi, z: 0 },
    { x:  1, y:  phi, z: 0 },
    { x: -1, y: -phi, z: 0 },
    { x:  1, y: -phi, z: 0 },
    { x: 0, y: -1, z:  phi },
    { x: 0, y:  1, z:  phi },
    { x: 0, y: -1, z: -phi },
    { x: 0, y:  1, z: -phi },
    { x:  phi, y: 0, z: -1 },
    { x:  phi, y: 0, z:  1 },
    { x: -phi, y: 0, z: -1 },
    { x: -phi, y: 0, z:  1 },
  ];

  const edges: [number, number][] = [
    [0, 11], [0, 5], [0, 1], [0, 7], [0, 10],
    [1, 5], [1, 9], [1, 8], [1, 7],
    [2, 11], [2, 4], [2, 3], [2, 6], [2, 10],
    [3, 4], [3, 9], [3, 8], [3, 6],
    [4, 5], [4, 9], [4, 11],
    [5, 9], [5, 11],
    [6, 7], [6, 8], [6, 10],
    [7, 8], [7, 10],
    [8, 9], [10, 11]
  ];

  const nodeBadges: NodeBadge[] = [
    { name: 'Dynamic Programming', vertexIndex: 0,  side: 'left',  offsetX: -75, offsetY: -35, color: '#8b5cf6' },
    { name: 'Sliding Window',      vertexIndex: 11, side: 'left',  offsetX: -70, offsetY: 5,   color: '#06b6d4' },
    { name: 'Graph BFS / DFS',     vertexIndex: 4,  side: 'left',  offsetX: -65, offsetY: 45,  color: '#10b981' },
    { name: 'Trees & Recursion',   vertexIndex: 1,  side: 'right', offsetX: 75,  offsetY: -35, color: '#ec4899' },
    { name: 'Union Find (DSU)',    vertexIndex: 9,  side: 'right', offsetX: 70,  offsetY: 5,   color: '#f59e0b' },
    { name: 'Binary Search',       vertexIndex: 8,  side: 'right', offsetX: 65,  offsetY: 45,  color: '#38bdf8' },
    { name: 'Database / SQL',      vertexIndex: 2,  side: 'right', offsetX: 65,  offsetY: 65,  color: '#f97316' },
  ];

  // Quick lookup: vertexIndex → badge
  const badgeByVertex = new Map(nodeBadges.map((b) => [b.vertexIndex, b]));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const resize = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    const observer = new IntersectionObserver((entries) => {
      isVisible.current = entries[0]?.isIntersecting ?? true;
    }, { threshold: 0.1 });
    if (containerRef.current) observer.observe(containerRef.current);

    let tick = 0;

    const rotatePoint = (p: Point3D, ax: number, ay: number): Point3D => {
      const cosY = Math.cos(ay);
      const sinY = Math.sin(ay);
      const x1 = p.x * cosY + p.z * sinY;
      const z1 = -p.x * sinY + p.z * cosY;
      const y1 = p.y;

      const cosX = Math.cos(ax);
      const sinX = Math.sin(ax);
      const y2 = y1 * cosX - z1 * sinX;
      const z2 = y1 * sinX + z1 * cosX;
      return { x: x1, y: y2, z: z2 };
    };

    const render = () => {
      if (!isVisible.current) {
        animId.current = requestAnimationFrame(render);
        return;
      }

      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const W = rect.width;
      const H = rect.height;

      if (!isDragging.current) {
        rotY.current += 0.005;
        rotX.current += 0.002;
      }
      tick += 0.03;

      ctx.clearRect(0, 0, W, H);

      const cx = W / 2;
      const cy = H / 2 + 5;
      const radius = Math.min(W, H) * 0.28;
      const fov = 320;

      // Transform 3D vertices
      const transformed = baseVertices.map((v) => {
        const r = rotatePoint(v, rotX.current, rotY.current);
        const scale = fov / (fov + r.z * radius * 0.55);
        const x2d = cx + r.x * radius * scale;
        const y2d = cy + r.y * radius * scale;
        return { ...r, x2d, y2d, scale };
      });

      // 1. Draw glowing background zero-g radial ambient field
      const corePulse = Math.sin(tick) * 0.15 + 0.85;
      const coreGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 0.9 * corePulse);
      coreGrad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
      coreGrad.addColorStop(0.3, 'rgba(148, 163, 184, 0.04)');
      coreGrad.addColorStop(1, 'transparent');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 0.9 * corePulse, 0, Math.PI * 2);
      ctx.fill();

      // 2. Draw 3D wireframe edges with sharp crisp lines
      edges.forEach(([i1, i2]) => {
        const p1 = transformed[i1];
        const p2 = transformed[i2];
        const avgZ = (p1.z + p2.z) / 2;
        const alpha = Math.max(0.25, (avgZ + 1.8) / 3.6);

        ctx.beginPath();
        ctx.moveTo(p1.x2d, p1.y2d);
        ctx.lineTo(p2.x2d, p2.y2d);
        ctx.strokeStyle = `rgba(226, 232, 240, ${alpha * 0.9})`;
        ctx.lineWidth = Math.max(0.6, (p1.scale + p2.scale) * 0.65);
        ctx.stroke();
      });

      // 3. Draw internal laser filament crossbeams
      transformed.forEach((p, idx) => {
        if (idx % 2 === 0) {
          ctx.beginPath();
          ctx.moveTo(p.x2d, p.y2d);
          ctx.lineTo(cx, cy);
          ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0.04, (p.z + 1.5) * 0.08)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      });

      // 4. Draw vertices node gems — badge vertices glow in topic color
      const newVertexCircles: VertexHitCircle[] = [];

      transformed.forEach((p, i) => {
        const badge = badgeByVertex.get(i);
        const nodeR = (i % 3 === 0 ? 4.2 : 3.4) * p.scale;
        const alpha = Math.max(0.35, (p.z + 2) / 3.5);
        const isHoveredNode = badge && hoveredBadge.current === badge.name;

        if (badge) {
          // Register this vertex as a hit circle (generous radius for easy clicking)
          const hitR = Math.max(nodeR * 2.8, 14);
          newVertexCircles.push({ name: badge.name, cx: p.x2d, cy: p.y2d, r: hitR, color: badge.color });
        }

        // Outer glow halo
        const haloColor = badge
          ? isHoveredNode
            ? badge.color
            : badge.color + '55'
          : `rgba(255, 255, 255, ${alpha * 0.28})`;
        const haloR = isHoveredNode ? nodeR * 3.8 : nodeR * 2.4;

        if (isHoveredNode) {
          // Extra outer pulse ring
          ctx.beginPath();
          ctx.arc(p.x2d, p.y2d, nodeR * 5.5 + Math.sin(tick * 3) * 2, 0, Math.PI * 2);
          ctx.strokeStyle = badge!.color + '44';
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x2d, p.y2d, haloR, 0, Math.PI * 2);
        ctx.fillStyle = haloColor;
        ctx.fill();

        // Core node dot — topic color for badge vertices, white for others
        if (isHoveredNode) {
          ctx.shadowColor = badge!.color;
          ctx.shadowBlur = 14;
        }
        ctx.beginPath();
        ctx.arc(p.x2d, p.y2d, nodeR, 0, Math.PI * 2);
        ctx.fillStyle = badge
          ? isHoveredNode ? badge.color : badge.color + 'cc'
          : (i % 2 === 0 ? '#ffffff' : '#e2e8f0');
        ctx.fill();
        if (isHoveredNode) { ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; }
      });

      vertexHitCircles.current = newVertexCircles;

      // 5. Draw node badges with connector lines — now with hover/click support
      const newHitBoxes: BadgeHitBox[] = [];

      nodeBadges.forEach((badge) => {
        const p = transformed[badge.vertexIndex];
        if (p.z > -0.4) {
          const badgeX = badge.side === 'left' ? p.x2d - 85 : p.x2d + 35;
          const badgeY = p.y2d + badge.offsetY * 0.5;

          ctx.font = '600 9.5px Inter, system-ui, sans-serif';
          const textW = ctx.measureText(badge.name).width;
          const padX = 7;
          const boxW = textW + padX * 2;
          const boxH = 18;
          const boxX = badge.side === 'left' ? badgeX - boxW + 40 : badgeX;
          const boxY = badgeY - boxH / 2;

          // Track hit box for click detection
          newHitBoxes.push({ name: badge.name, x: boxX, y: boxY, w: boxW, h: boxH });

          const isHovered = hoveredBadge.current === badge.name;

          // Connector line from vertex to badge
          ctx.beginPath();
          ctx.moveTo(p.x2d, p.y2d);
          const midX = (p.x2d + (badge.side === 'left' ? boxX + boxW : boxX)) / 2;
          ctx.lineTo(midX, boxY + boxH / 2);
          ctx.lineTo(badge.side === 'left' ? boxX + boxW : boxX, boxY + boxH / 2);
          ctx.strokeStyle = isHovered ? `${badge.color}88` : 'rgba(255, 255, 255, 0.25)';
          ctx.lineWidth = isHovered ? 1.2 : 0.8;
          ctx.stroke();

          // Badge pill container — glow on hover
          if (isHovered) {
            ctx.shadowColor = badge.color;
            ctx.shadowBlur = 12;
          }
          ctx.fillStyle = isHovered ? `${badge.color}22` : 'rgba(10, 10, 12, 0.92)';
          ctx.strokeStyle = isHovered ? badge.color : 'rgba(255, 255, 255, 0.12)';
          ctx.lineWidth = isHovered ? 1.4 : 1;
          ctx.beginPath();
          ctx.roundRect(boxX, boxY, boxW, boxH, 6);
          ctx.fill();
          ctx.stroke();
          if (isHovered) { ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; }

          // Icon indicator dot
          ctx.beginPath();
          ctx.arc(boxX + 6, boxY + boxH / 2, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = badge.color;
          ctx.fill();

          // Text
          ctx.fillStyle = isHovered ? '#ffffff' : '#f8fafc';
          ctx.fillText(badge.name, boxX + 13, boxY + boxH / 2 + 3.5);

          // Hover hint — '↗ view questions'
          if (isHovered) {
            ctx.fillStyle = badge.color;
            ctx.font = '8px Inter, system-ui, sans-serif';
            const hintText = '\u2197 view questions';
            const hintW = ctx.measureText(hintText).width;
            const hintX = badge.side === 'left' ? boxX + boxW - hintW - 2 : boxX + 2;
            ctx.fillText(hintText, hintX, boxY - 4);
            ctx.font = '600 9.5px Inter, system-ui, sans-serif';
          }
        }
      });

      badgeHitBoxes.current = newHitBoxes;

      animId.current = requestAnimationFrame(render);
    };

    animId.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', resize);
      observer.disconnect();
      if (animId.current) cancelAnimationFrame(animId.current);
    };
  }, []);

  const getCanvasPos = (e: React.PointerEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const hitTestBadge = (x: number, y: number): string | null => {
    // Check badge pill rectangles first
    for (const hb of badgeHitBoxes.current) {
      if (x >= hb.x && x <= hb.x + hb.w && y >= hb.y && y <= hb.y + hb.h) return hb.name;
    }
    // Then check vertex dot circles
    for (const vc of vertexHitCircles.current) {
      const dx = x - vc.cx;
      const dy = y - vc.cy;
      if (dx * dx + dy * dy <= vc.r * vc.r) return vc.name;
    }
    return null;
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    hasDragged.current = false;
    lastPos.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) canvasRef.current.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = useCallback((e: React.PointerEvent) => {
    const pos = getCanvasPos(e);
    if (isDragging.current) {
      const dx = e.clientX - lastPos.current.x;
      const dy = e.clientY - lastPos.current.y;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) hasDragged.current = true;
      rotY.current += dx * 0.008;
      rotX.current -= dy * 0.008;
      lastPos.current = { x: e.clientX, y: e.clientY };
      hoveredBadge.current = null;
    } else {
      const hit = hitTestBadge(pos.x, pos.y);
      hoveredBadge.current = hit;
      if (canvasRef.current) canvasRef.current.style.cursor = hit ? 'pointer' : 'grab';
    }
  }, []);

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    const wasDrag = hasDragged.current;
    isDragging.current = false;
    hasDragged.current = false;
    if (canvasRef.current && canvasRef.current.hasPointerCapture(e.pointerId)) {
      canvasRef.current.releasePointerCapture(e.pointerId);
    }
    if (!wasDrag && onTopicClick) {
      const pos = getCanvasPos(e);
      const hit = hitTestBadge(pos.x, pos.y);
      if (hit) onTopicClick(hit);
    }
  }, [onTopicClick]);

  const handlePointerLeave = () => {
    hoveredBadge.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = 'grab';
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full min-h-[380px] lg:min-h-[400px] h-full rounded-3xl bg-[#0a0a0a]/95 border border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.6)] backdrop-blur-2xl overflow-hidden flex flex-col justify-between p-4"
    >
      {/* Title Header */}
      <div className="relative z-10 flex items-center justify-between pointer-events-none">
        <h3 className="text-xs font-bold text-slate-200 tracking-tight flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.9)]" />
          <span>Algorithm Memory Core</span>
          <span className="text-[10px] font-mono text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded border border-indigo-500/20">3D Spatial</span>
        </h3>
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
      </div>

      {/* 3D Canvas */}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerLeave}
        className="absolute inset-0 w-full h-full cursor-grab active:cursor-grabbing touch-none z-0"
        title="Click a topic node to filter questions · Drag to rotate"
      />

      {/* Subtle bottom note */}
      <div className="relative z-10 flex items-center justify-between text-[10px] text-slate-400 pointer-events-none">
        <span className="font-medium text-slate-400">{activePatternsCount} Active Pattern Nodes</span>
        <span className="font-mono text-[9px] text-slate-500">Click node · Drag to rotate</span>
      </div>
    </div>
  );
}
