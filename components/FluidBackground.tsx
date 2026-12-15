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

  useEffect(() => {
    return scrollYProgress.on('change', (v) => {
      scrollRef.current = v;
    });
  }, [scrollYProgress]);

  // 3-Scene Scroll Transitions mimicking the No-To (Notosan) Dribbble Shot
  const scene1Opacity = useTransform(scrollYProgress, [0, 0.25, 0.42], [1, 0.6, 0]);
  const scene2Opacity = useTransform(scrollYProgress, [0.16, 0.38, 0.64, 0.8], [0, 1, 0.9, 0.15]);
  const scene3Opacity = useTransform(scrollYProgress, [0.58, 0.78, 1], [0, 0.95, 1]);

  // Depth Parallax
  const mountainFarY = useTransform(scrollYProgress, [0, 0.45], ['0%', '12%']);
  const mountainMidY = useTransform(scrollYProgress, [0, 0.45], ['0%', '20%']);
  const travelerY = useTransform(scrollYProgress, [0, 0.45], ['0%', '28%']);

  // 60fps HTML5 Canvas Real-Time Simulation (Lake Ripples, Waterfall Gravity, Cranes, Wind Grass, Fireflies)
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

    const wfCenterX = () => width * 0.23;
    const wfWidth = () => Math.max(96, width * 0.11);
    const poolY = () => height * 0.87;

    const drops: WaterDrop[] = Array.from({ length: 140 }, () => ({
      x: wfCenterX() + (Math.random() - 0.5) * wfWidth(),
      y: Math.random() * poolY(),
      vx: (Math.random() - 0.5) * 14,
      vy: 230 + Math.random() * 270,
      len: 18 + Math.random() * 36,
      alpha: 0.25 + Math.random() * 0.52,
      width: 1 + Math.random() * 2.2,
    }));

    const splashes: SplashParticle[] = [];
    const ripples: Ripple[] = [];

    const birds: Bird[] = Array.from({ length: 9 }, (_, i) => ({
      x: width * (0.32 + i * 0.055) + Math.random() * 35,
      y: height * (0.22 + (i % 3) * 0.048) + Math.random() * 22,
      speed: 14 + Math.random() * 9,
      size: 8 + (i % 3) * 2.5,
      phase: Math.random() * Math.PI * 2,
      flapSpeed: 4.0 + Math.random() * 1.6,
    }));

    const motes: Mote[] = Array.from({ length: 44 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 10,
      vy: -6 - Math.random() * 14,
      r: 1.2 + Math.random() * 2.2,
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
      const heroVis = Math.max(0, 1 - s / 0.4);
      const waterfallVis =
        s < 0.16
          ? 0
          : s < 0.36
          ? (s - 0.16) / 0.2
          : s < 0.72
          ? 1
          : Math.max(0.25, 1 - (s - 0.72) / 0.28);

      // ==================== A. HERO LAKE SHIMMER, CRANES & WIND GRASS ====================
      if (heroVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = heroVis;

        const lakeTop = height * 0.7;
        const lakeBottom = height * 0.89;
        const sunX = width * 0.72;

        // Warm sunset reflection bands dancing on the lake
        for (let i = 0; i < 16; i++) {
          const p = i / 16;
          const y = lakeTop + p * (lakeBottom - lakeTop);
          const waveX = Math.sin(elapsed * 1.4 + i * 0.85) * (12 + p * 18);
          const shimmerW = 85 + p * 210 + Math.sin(elapsed * 2.0 + i) * 26;
          const alpha = (0.2 - p * 0.09) * (0.75 + 0.25 * Math.sin(elapsed * 2.5 + i));

          ctx.fillStyle = `rgba(255, 212, 168, ${Math.max(0.03, alpha)})`;
          ctx.beginPath();
          ctx.ellipse(sunX + waveX, y, shimmerW, 1.8 + p * 1.4, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Gentle horizontal lake wave lines
        ctx.strokeStyle = 'rgba(255, 194, 150, 0.15)';
        ctx.lineWidth = 1.2;
        for (let w = 0; w < 6; w++) {
          const baseY = lakeTop + 16 + w * 22;
          ctx.beginPath();
          for (let x = width * 0.12; x <= width * 0.92; x += 28) {
            const wy = baseY + Math.sin(x * 0.015 + elapsed * 1.5 + w) * 2.4;
            if (x === width * 0.12) ctx.moveTo(x, wy);
            else ctx.lineTo(x, wy);
          }
          ctx.stroke();
        }

        // White Cranes gliding across sunlit mountain peaks
        ctx.strokeStyle = 'rgba(255, 248, 238, 0.92)';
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

          ctx.lineWidth = Math.max(1.5, b.size * 0.18);
          ctx.beginPath();
          ctx.moveTo(bx - b.size, by + wingTipY);
          ctx.quadraticCurveTo(bx - b.size * 0.45, by - b.size * 0.45, bx, by);
          ctx.quadraticCurveTo(bx + b.size * 0.45, by - b.size * 0.45, bx + b.size, by + wingTipY);
          ctx.stroke();
        }

        // Wind-driven swaying foreground grass on right ridge
        const grassCount = 38;
        for (let g = 0; g < grassCount; g++) {
          const gx = width * (0.6 + (g / grassCount) * 0.39);
          const gy = height * (0.83 - (g / grassCount) * 0.15);
          const bladeH = 40 + (g % 5) * 14;
          const wind =
            Math.sin(elapsed * 1.8 + gx * 0.015) * 11 +
            Math.sin(elapsed * 3.1 + g) * 4;

          ctx.fillStyle = g % 2 === 0 ? '#161438' : '#211c4f';
          ctx.beginPath();
          ctx.moveTo(gx - 2.6, gy + 14);
          ctx.quadraticCurveTo(gx + wind * 0.5, gy - bladeH * 0.5, gx + wind, gy - bladeH);
          ctx.quadraticCurveTo(gx + wind * 0.5 + 3, gy - bladeH * 0.5, gx + 2.6, gy + 14);
          ctx.closePath();
          ctx.fill();
        }

        ctx.restore();
      }

      // ==================== B. WATERFALL FLUID & SPLASH SIMULATION ====================
      if (waterfallVis > 0.02) {
        ctx.save();
        ctx.globalAlpha = waterfallVis;

        const cx = wfCenterX();
        const ww = wfWidth();
        const py = poolY();

        const streamGrad = ctx.createLinearGradient(0, 0, 0, py);
        streamGrad.addColorStop(0, 'rgba(147, 197, 253, 0.38)');
        streamGrad.addColorStop(0.65, 'rgba(96, 165, 250, 0.24)');
        streamGrad.addColorStop(1, 'rgba(224, 242, 254, 0.42)');
        ctx.fillStyle = streamGrad;
        ctx.fillRect(cx - ww / 2, 0, ww, py);

        const gravity = 650;
        ctx.lineCap = 'round';
        for (const d of drops) {
          d.vy += gravity * dt;
          d.x += d.vx * dt + Math.sin(elapsed * 3 + d.y * 0.02) * 8 * dt;
          d.y += d.vy * dt;

          if (d.y >= py) {
            if (splashes.length < 95 && Math.random() < 0.58) {
              splashes.push({
                x: d.x,
                y: py,
                vx: (Math.random() - 0.5) * 95,
                vy: -(75 + Math.random() * 140),
                radius: 1.5 + Math.random() * 2.5,
                alpha: 0.68,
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
            d.x = cx + (Math.random() - 0.5) * ww;
            d.y = -Math.random() * 60;
            d.vx = (Math.random() - 0.5) * 14;
            d.vy = 210 + Math.random() * 250;
          }

          ctx.strokeStyle = `rgba(224, 242, 254, ${d.alpha})`;
          ctx.lineWidth = d.width;
          ctx.beginPath();
          ctx.moveTo(d.x, d.y);
          ctx.lineTo(d.x - d.vx * 0.03, d.y - d.len);
          ctx.stroke();
        }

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
          ctx.fillStyle = `rgba(224, 242, 254, ${sp.alpha * fade})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.radius * (0.7 + fade * 0.5), 0, Math.PI * 2);
          ctx.fill();
        }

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

        const mistGrad = ctx.createRadialGradient(cx, py, 10, cx, py, ww * 1.9);
        mistGrad.addColorStop(0, 'rgba(186, 230, 253, 0.32)');
        mistGrad.addColorStop(1, 'rgba(147, 197, 253, 0)');
        ctx.fillStyle = mistGrad;
        ctx.beginPath();
        ctx.ellipse(cx, py, ww * 1.9, 52, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      // ==================== C. FLOATING DUST MOTES & FIREFLIES ====================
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
          waterfallVis > 0.45
            ? `rgba(125, 211, 252, ${pulse * 0.65})`
            : `rgba(255, 224, 178, ${pulse * 0.62})`;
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
      {/* ==================== SCENE 1: SUNSET MOUNTAIN & TRAVELER ("VISITE") ==================== */}
      <motion.div
        style={{ opacity: scene1Opacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #5d447a 0%, #9b5a73 16%, #e78367 38%, #f8b489 55%, #7e649f 76%, #252252 100%)',
          }}
        />

        {/* Warm Sun Halo behind Right Peak */}
        <div
          className="absolute -top-[8%] right-[10%] w-[64vw] h-[64vw] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(255,238,204,0.92) 0%, rgba(255,172,118,0.48) 34%, transparent 70%)',
          }}
        />

        {/* Faceted Sunlit Mountain Range & Lake */}
        <motion.svg
          style={{ y: mountainFarY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <defs>
            <linearGradient id="ntSunPeak" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffe1ba" />
              <stop offset="48%" stopColor="#ec8e6a" />
              <stop offset="100%" stopColor="#5e4b8b" />
            </linearGradient>
            <linearGradient id="ntShadowSlope" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#725896" />
              <stop offset="100%" stopColor="#2e275d" />
            </linearGradient>
            <linearGradient id="ntLake" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f5a97f" stopOpacity="0.6" />
              <stop offset="45%" stopColor="#584b8c" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#1b1842" />
            </linearGradient>
          </defs>

          <path
            d="M0 545 L190 435 L350 495 L530 375 L710 460 L890 305 L1060 200 L1245 280 L1440 225 L1440 900 L0 900 Z"
            fill="url(#ntShadowSlope)"
            opacity="0.72"
          />
          <path
            d="M650 530 L860 350 L1045 200 L1195 275 L1335 225 L1440 295 L1440 680 L650 680 Z"
            fill="url(#ntSunPeak)"
          />
          <path
            d="M650 530 L860 350 L1045 200 L990 420 L885 565 L650 645 Z"
            fill="#4b3c78"
            opacity="0.74"
          />

          <rect x="0" y="620" width="1440" height="280" fill="url(#ntLake)" />
          <path
            d="M0 605 Q360 572 720 605 T1440 590 L1440 652 L0 652 Z"
            fill="#f9b998"
            opacity="0.22"
          />
          {/* Lake Stones */}
          <ellipse cx="420" cy="765" rx="34" ry="12" fill="#201b47" />
          <ellipse cx="640" cy="742" rx="22" ry="8" fill="#2a2459" />
        </motion.svg>

        {/* Midground Twilight Hills */}
        <motion.svg
          style={{ y: mountainMidY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <path d="M0 570 Q210 500 450 610 T860 660 L860 900 L0 900 Z" fill="#272152" opacity="0.92" />
          <path d="M620 710 Q950 645 1440 590 L1440 900 L620 900 Z" fill="#1f1a45" />
        </motion.svg>

        {/* Foreground Cliff & Anime Traveler Silhouette */}
        <motion.svg
          style={{ y: travelerY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          <path d="M0 845 Q380 790 780 720 Q1120 655 1440 565 L1440 900 L0 900 Z" fill="#111029" />
          <g transform="translate(1155, 455)">
            <line x1="-18" y1="35" x2="-40" y2="205" stroke="#2c244f" strokeWidth="5" strokeLinecap="round" />
            <path d="M18 58 Q-12 105 -20 178 L66 188 Q74 115 50 58 Z" fill="#171436" />
            <path d="M44 62 Q68 112 62 178 L48 178 Q52 115 36 62 Z" fill="#c26747" opacity="0.88" />
            <rect x="-8" y="64" width="28" height="44" rx="8" fill="#5e3a47" />
            <path d="M-26 52 Q28 8 82 52 Q28 62 -26 52 Z" fill="#e0a56c" />
            <path d="M-26 52 Q28 32 82 52 Q28 62 -26 52 Z" fill="#8f5438" opacity="0.6" />
          </g>
        </motion.svg>
      </motion.div>

      {/* ==================== SCENE 2: WATERFALL & SUNBEAMS ("TRANQUILITY") ==================== */}
      <motion.div
        style={{ opacity: scene2Opacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, #0b0d1e 0%, #14183b 48%, #0d1024 100%)' }}
        />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-75"
        >
          <defs>
            <linearGradient id="ntBeam" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5a97f" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#f5a97f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M0 0 L245 0 Q215 380 185 900 L0 900 Z" fill="#090b18" />
          <path d="M1215 0 L1440 0 L1440 900 L1175 900 Q1205 420 1215 0 Z" fill="#090b18" />
          <polygon points="320,0 520,0 980,900 680,900" fill="url(#ntBeam)" />
          <polygon points="640,0 780,0 1240,900 1020,900" fill="url(#ntBeam)" />
          {/* Seated Fishing Traveler & Turtle Silhouette (Bottom Right) */}
          <g transform="translate(1060, 690)" opacity="0.88">
            <path d="M-80 120 Q0 65 110 85 L160 210 L-120 210 Z" fill="#12142b" />
            <ellipse cx="-25" cy="92" rx="18" ry="10" fill="#2d325a" />
            <path d="M22 25 Q45 5 68 25 Q45 32 22 25 Z" fill="#d99b5e" />
            <path d="M30 28 L60 28 L66 86 L24 86 Z" fill="#c26747" opacity="0.85" />
            <line x1="25" y1="55" x2="-95" y2="118" stroke="#64748b" strokeWidth="2.5" />
          </g>
        </svg>
      </motion.div>

      {/* ==================== SCENE 3: BIODIVERSITY FOREST & DEER ==================== */}
      <motion.div
        style={{ opacity: scene3Opacity }}
        className="absolute inset-0 will-change-transform"
      >
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(180deg, #0d1024 0%, #181c42 52%, #0a0c1a 100%)' }}
        />
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full opacity-80"
        >
          {/* Mossy Cliff Ledges */}
          <path d="M0 720 Q360 660 720 715 T1440 675 L1440 900 L0 900 Z" fill="#10132b" />
          <path d="M520 780 Q820 725 1180 770 L1180 900 L520 900 Z" fill="#181d3d" />
          {/* Stylized Spotted Sika Deer Silhouette (Right-Center) */}
          <g transform="translate(930, 560)">
            {/* Legs */}
            <line x1="24" y1="105" x2="18" y2="215" stroke="#b98b68" strokeWidth="8" strokeLinecap="round" />
            <line x1="44" y1="105" x2="48" y2="215" stroke="#9c7152" strokeWidth="8" strokeLinecap="round" />
            <line x1="108" y1="105" x2="102" y2="215" stroke="#b98b68" strokeWidth="8" strokeLinecap="round" />
            <line x1="126" y1="105" x2="134" y2="215" stroke="#9c7152" strokeWidth="8" strokeLinecap="round" />
            {/* Body */}
            <ellipse cx="78" cy="96" rx="64" ry="34" fill="#c9966f" />
            {/* Neck & Head */}
            <path d="M22 86 L8 22 L32 22 L46 82 Z" fill="#c9966f" />
            <ellipse cx="12" cy="20" rx="22" ry="12" fill="#d4a37d" />
            {/* Ears */}
            <ellipse cx="26" cy="4" rx="5" ry="13" transform="rotate(20 26 4)" fill="#b98b68" />
            <ellipse cx="34" cy="7" rx="5" ry="12" transform="rotate(35 34 7)" fill="#9c7152" />
            {/* White Spots */}
            <circle cx="62" cy="84" r="3.5" fill="#fff3e0" opacity="0.85" />
            <circle cx="80" cy="92" r="3.5" fill="#fff3e0" opacity="0.85" />
            <circle cx="96" cy="82" r="3" fill="#fff3e0" opacity="0.85" />
            <circle cx="108" cy="95" r="3.5" fill="#fff3e0" opacity="0.85" />
          </g>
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
