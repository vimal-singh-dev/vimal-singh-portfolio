/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface WaterDrop {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  alpha: number;
  width: number;
}

interface SplashParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  life: number;
  maxLife: number;
}

interface Ripple {
  x: number;
  y: number;
  rx: number;
  ry: number;
  alpha: number;
}

interface Bird {
  x: number;
  y: number;
  speed: number;
  size: number;
  phase: number;
  flapSpeed: number;
}

interface Mote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

const FluidBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollRef = useRef<number>(0);

  // Sync scroll progress to ref for 60fps canvas loop without React re-renders
  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      scrollRef.current = v;
    });
  }, [scrollYProgress]);

  // GPU-composited scroll parallax for static mountain & cliff geometry
  const heroOpacity = useTransform(scrollYProgress, [0, 0.28, 0.45], [1, 0.45, 0.08]);
  const mountainFarY = useTransform(scrollYProgress, [0, 0.5], ['0%', '14%']);
  const mountainMidY = useTransform(scrollYProgress, [0, 0.5], ['0%', '22%']);
  const travelerY = useTransform(scrollYProgress, [0, 0.5], ['0%', '28%']);
  const twilightOpacity = useTransform(scrollYProgress, [0.12, 0.36, 1], [0, 0.94, 1]);

  // Real-time HTML5 Canvas Physics Simulation (Water Flow, Gravity Waterfall, Wind Grass, Birds, Motes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.75);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    // 1. Initialize Waterfall Gravity Particles
    const wfCenterX = () => width * 0.23;
    const wfWidth = () => Math.max(90, width * 0.105);
    const poolY = () => height * 0.87;

    const drops: WaterDrop[] = Array.from({ length: 130 }, () => ({
      x: wfCenterX() + (Math.random() - 0.5) * wfWidth(),
      y: Math.random() * poolY(),
      vx: (Math.random() - 0.5) * 14,
      vy: 220 + Math.random() * 260,
      len: 18 + Math.random() * 34,
      alpha: 0.25 + Math.random() * 0.5,
      width: 1 + Math.random() * 2.2,
    }));

    const splashes: SplashParticle[] = [];
    const ripples: Ripple[] = [];

    // 2. Initialize Soaring Birds
    const birds: Bird[] = Array.from({ length: 8 }, (_, i) => ({
      x: width * (0.35 + i * 0.06) + Math.random() * 40,
      y: height * (0.24 + (i % 3) * 0.045) + Math.random() * 25,
      speed: 14 + Math.random() * 10,
      size: 7 + (i % 3) * 2.5,
      phase: Math.random() * Math.PI * 2,
      flapSpeed: 4.2 + Math.random() * 1.8,
    }));

    // 3. Initialize Atmospheric Dust Motes / Fireflies
    const motes: Mote[] = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 10,
      vy: -6 - Math.random() * 14,
      r: 1.2 + Math.random() * 2.4,
      phase: Math.random() * Math.PI * 2,
    }));

    let lastTime = performance.now();
    let elapsed = 0;

    const render = (now: number) => {
      animId = requestAnimationFrame(render);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += dt;

      ctx.clearRect(0, 0, width, height);

      const s = scrollRef.current;
      const heroVis = Math.max(0, 1 - s / 0.42);
      const twilightVis = Math.min(1, Math.max(0, (s - 0.1) / 0.28));

      // ==================== A. HERO LAKE WATER SIMULATION & BIRDS ====================
      if (heroVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = heroVis;

        // Animated Lake Surface Ripples & Sunset Shimmer
        const lakeTop = height * 0.69;
        const lakeBottom = height * 0.88;
        const sunX = width * 0.72;

        for (let i = 0; i < 16; i++) {
          const progress = i / 16;
          const y = lakeTop + progress * (lakeBottom - lakeTop);
          const waveOffset = Math.sin(elapsed * 1.4 + i * 0.8) * (12 + progress * 18);
          const shimmerWidth = 90 + progress * 220 + Math.sin(elapsed * 2.1 + i) * 28;
          const alpha = (0.18 - progress * 0.08) * (0.75 + 0.25 * Math.sin(elapsed * 2.6 + i));

          ctx.fillStyle = `rgba(255, 206, 158, ${Math.max(0.03, alpha)})`;
          ctx.beginPath();
          ctx.ellipse(sunX + waveOffset, y, shimmerWidth, 1.8 + progress * 1.4, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Gentle Horizontal Lake Wave Lines
        ctx.strokeStyle = 'rgba(245, 169, 127, 0.14)';
        ctx.lineWidth = 1.2;
        for (let w = 0; w < 6; w++) {
          const baseY = lakeTop + 18 + w * 22;
          ctx.beginPath();
          for (let x = width * 0.15; x <= width * 0.92; x += 28) {
            const wy = baseY + Math.sin(x * 0.015 + elapsed * 1.6 + w) * 2.5;
            if (x === width * 0.15) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }

        // Soaring Birds with Realistic Sinusoidal Wing Flapping
        ctx.strokeStyle = 'rgba(255, 243, 224, 0.9)';
        ctx.lineCap = 'round';
        for (const b of birds) {
          b.x += b.speed * dt;
          const bobY = Math.sin(elapsed * 1.1 + b.phase) * 6;
          if (b.x > width + 60) {
            b.x = -50;
            b.y = height * (0.2 + Math.random() * 0.16);
          }

          const flap = Math.sin(elapsed * b.flapSpeed + b.phase);
          const wingTipY = flap * b.size * 0.65;
          const bx = b.x;
          const by = b.y + bobY;

          ctx.lineWidth = Math.max(1.4, b.size * 0.18);
          ctx.beginPath();
          ctx.moveTo(bx - b.size, by + wingTipY);
          ctx.quadraticCurveTo(bx - b.size * 0.45, by - b.size * 0.45, bx, by);
          ctx.quadraticCurveTo(bx + b.size * 0.45, by - b.size * 0.45, bx + b.size, by + wingTipY);
          ctx.stroke();
        }

        // Wind-Driven Swaying Foreground Grass Blades (Right Cliff)
        const grassCount = 36;
        for (let g = 0; g < grassCount; g++) {
          const gx = width * (0.62 + (g / grassCount) * 0.37);
          const gy = height * (0.82 - (g / grassCount) * 0.14);
          const bladeH = 38 + (g % 5) * 14;
          const wind =
            Math.sin(elapsed * 1.8 + gx * 0.015) * 10 +
            Math.sin(elapsed * 3.1 + g) * 4;

          ctx.fillStyle = g % 2 === 0 ? '#161438' : '#1e1a48';
          ctx.beginPath();
          ctx.moveTo(gx - 2.5, gy + 12);
          ctx.quadraticCurveTo(gx + wind * 0.5, gy - bladeH * 0.5, gx + wind, gy - bladeH);
          ctx.quadraticCurveTo(gx + wind * 0.5 + 3, gy - bladeH * 0.5, gx + 2.5, gy + 12);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }

      // ==================== B. TWILIGHT WATERFALL FLUID SIMULATION ====================
      if (twilightVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = twilightVis;

        const cx = wfCenterX();
        const ww = wfWidth();
        const py = poolY();

        // Translucent Base Water Curtain
        const streamGrad = ctx.createLinearGradient(0, 0, 0, py);
        streamGrad.addColorStop(0, 'rgba(147, 197, 253, 0.34)');
        streamGrad.addColorStop(0.65, 'rgba(96, 165, 250, 0.22)');
        streamGrad.addColorStop(1, 'rgba(191, 219, 254, 0.38)');
        ctx.fillStyle = streamGrad;
        ctx.fillRect(cx - ww / 2, 0, ww, py);

        // Gravity-Accelerated Water Streaks
        const gravity = 640;
        ctx.lineCap = 'round';
        for (const d of drops) {
          d.vy += gravity * dt;
          d.x += d.vx * dt + Math.sin(elapsed * 3 + d.y * 0.02) * 8 * dt;
          d.y += d.vy * dt;

          // Plunge pool impact -> spawn splash & expanding ripple
          if (d.y >= py) {
            if (splashes.length < 90 && Math.random() < 0.55) {
              splashes.push({
                x: d.x,
                y: py,
                vx: (Math.random() - 0.5) * 95,
                vy: -(70 + Math.random() * 135),
                radius: 1.5 + Math.random() * 2.5,
                alpha: 0.65,
                life: 0,
                maxLife: 0.55 + Math.random() * 0.45,
              });
            }
            if (ripples.length < 18 && Math.random() < 0.14) {
              ripples.push({
                x: cx + (Math.random() - 0.5) * (ww * 1.4),
                y: py + (Math.random() - 0.2) * 18,
                rx: 8,
                ry: 2.5,
                alpha: 0.45,
              });
            }
            // Reset drop to top of waterfall
            d.x = cx + (Math.random() - 0.5) * ww;
            d.y = -Math.random() * 60;
            d.vx = (Math.random() - 0.5) * 14;
            d.vy = 200 + Math.random() * 240;
          }

          ctx.strokeStyle = `rgba(224, 242, 254, ${d.alpha})`;
          ctx.lineWidth = d.width;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.vx * 0.03, d.y - d.len);
          ctx.stroke();
        }

        // Splash Droplets & Rising Mist under Gravity
        for (let i = splashes.length - 1; i >= 0; i--) {
          const sp = splashes[i];
          sp.life += dt;
          if (sp.life >= sp.maxLife) {
            splashes.splice(i, 1);
            continue;
          }
          sp.vy += 380 * dt;
          sp.x += sp.vx * dt;
          sp.y += sp.vy * dt;
          const fade = 1 - sp.life / sp.maxLife;

          ctx.fillStyle = `rgba(219, 234, 254, ${sp.alpha * fade})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.radius * (0.7 + fade * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }

        // Expanding Concentric Pool Ripples
        for (let i = ripples.length - 1; i >= 0; i--) {
          const rp = ripples[i];
          rp.rx += 52 * dt;
          rp.ry += 12 * dt;
          rp.alpha -= 0.38 * dt;
          if (rp.alpha <= 0) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(186, 230, 253, ${rp.alpha})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.ellipse(rp.x, rp.y, rp.rx, rp.ry, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Plunge Pool Mist Glow
        const mistGrad = ctx.createRadialGradient(cx, py, 10, cx, py, ww * 1.8);
        mistGrad.addColorStop(0, 'rgba(186, 230, 253, 0.28)');
        mistGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
        ctx.fillStyle = mistGrad;
        ctx.beginPath();
        ctx.ellipse(cx, py, ww * 1.8, 48, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // ==================== C. FLOATING DUST MOTES / TWILIGHT FIREFLIES ====================
      for (const m of motes) {
        m.x += (m.vx + Math.sin(elapsed * 0.9 + m.phase) * 8) * dt;
        m.y += m.vy * dt;
        if (m.y < -10) {
          m.y = height + 10;
          m.x = Math.random() * width;
        }
        if (m.x < -10) m.x = width + 10;
        if (m.x > width + 10) m.x = -10;

        const pulse = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(elapsed * 2.2 + m.phase));
        ctx.fillStyle =
          twilightVis > 0.45
            ? `rgba(125, 211, 252, ${pulse * 0.65})`
            : `rgba(255, 224, 178, ${pulse * 0.6})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0b0d1e] pointer-events-none select-none">
      {/* ==================== SCENE 1: SUNSET MOUNTAIN HERO ==================== */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #4b3869 0%, #8e5470 18%, #e27a66 40%, #f5a97f 56%, #7d629c 76%, #24214d 100%)',
          }}
        />

        {/* Sun Halo Glow behind right peaks */}
        <div
          className="absolute -top-[10%] right-[12%] w-[65vw] h-[65vw] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(255,232,194,0.88) 0%, rgba(255,168,118,0.45) 35%, transparent 70%)',
          }}
        />

        {/* Far Sun-Lit Mountain Range */}
        <motion.svg
          style={{ y: mountainFarY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <defs>
            <linearGradient id="sunlitPeak" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffd3a5" />
              <stop offset="45%" stopColor="#e88a68" />
              <stop offset="100%" stopColor="#5a4985" />
            </linearGradient>
            <linearGradient id="shadowSlope" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#6a528f" />
              <stop offset="100%" stopColor="#2c2659" />
            </linearGradient>
            <linearGradient id="lakeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f5a97f" stopOpacity="0.65" />
              <stop offset="45%" stopColor="#6f5a9e" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#1b1840" />
            </linearGradient>
          </defs>

          <path
            d="M0 540 L180 430 L340 490 L520 380 L700 460 L880 310 L1080 210 L1240 290 L1440 230 L1440 900 L0 900 Z"
            fill="url(#shadowSlope)"
            opacity="0.7"
          />
          <path
            d="M660 520 L860 350 L1045 205 L1190 275 L1330 225 L1440 290 L1440 680 L660 680 Z"
            fill="url(#sunlitPeak)"
          />
          <path
            d="M660 520 L860 350 L1045 205 L990 420 L890 560 L660 640 Z"
            fill="#483a73"
            opacity="0.72"
          />

          <rect x="0" y="620" width="1440" height="280" fill="url(#lakeGrad)" />
          <path
            d="M0 600 Q360 570 720 605 T1440 590 L1440 650 L0 650 Z"
            fill="#f7b292"
            opacity="0.2"
          />
        </motion.svg>

        {/* Midground Twilight Hills */}
        <motion.svg
          style={{ y: mountainMidY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <path
            d="M0 570 Q210 500 450 610 T860 660 L860 900 L0 900 Z"
            fill="#272152"
            opacity="0.92"
          />
          <path
            d="M620 710 Q950 645 1440 590 L1440 900 L620 900 Z"
            fill="#1f1a45"
          />
        </motion.svg>

        {/* Foreground Cliff & Anime Traveler Silhouette */}
        <motion.svg
          style={{ y: travelerY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <path
            d="M0 845 Q380 790 780 720 Q1120 655 1440 565 L1440 900 L0 900 Z"
            fill="#111029"
          />
          <g transform="translate(1155, 455)">
            <line x1="-18" y1="35" x2="-40" y2="205" stroke="#2c244f" strokeWidth="5" strokeLinecap="round" />
            <path d="M18 58 Q-12 105 -20 178 L66 188 Q74 115 50 58 Z" fill="#171436" />
            <path d="M44 62 Q68 112 62 178 L48 178 Q52 115 36 62 Z" fill="#c26747" opacity="0.85" />
            <rect x="-8" y="64" width="28" height="44" rx="8" fill="#5e3a47" />
            <path d="M-26 52 Q28 8 82 52 Q28 62 -26 52 Z" fill="#d99b5e" />
            <path d="M-26 52 Q28 32 82 52 Q28 62 -26 52 Z" fill="#8f5438" opacity="0.6" />
          </g>
        </motion.svg>
      </motion.div>

      {/* ==================== SCENE 2: TWILIGHT CLIFFS & LIGHT SHAFTS (ON SCROLL) ==================== */}
      <motion.div
        style={{ opacity: twilightOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #0b0d1e 0%, #131636 45%, #0d1024 100%)',
          }}
        />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-70"
        >
          <defs>
            <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5a97f" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#f5a97f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0 L240 0 Q210 380 180 900 L0 900 Z" fill="#090b18" />
          <path d="M1220 0 L1440 0 L1440 900 L1180 900 Q1210 420 1220 0 Z" fill="#090b18" />
          <polygon points="320,0 520,0 980,900 680,900" fill="url(#beamGrad)" />
          <polygon points="640,0 780,0 1240,900 1020,900" fill="url(#beamGrad)" />
        </svg>
      </motion.div>

      {/* ==================== REAL-TIME PHYSICS SIMULATION CANVAS ==================== */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

      {/* Subtle Left-side Readability Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,11,24,0.62) 0%, rgba(10,11,24,0.28) 48%, rgba(10,11,24,0.04) 100%)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0b18]/25 via-transparent to-[#0a0b18]/65" />
    </div>
  );
};

export default FluidBackground;
