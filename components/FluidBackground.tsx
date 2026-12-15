/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const FluidBackground: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // GPU-composited scroll parallax & twilight transition (zero React re-renders)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.28, 0.45], [1, 0.45, 0.08]);
  const mountainFarY = useTransform(scrollYProgress, [0, 0.5], ['0%', '14%']);
  const mountainMidY = useTransform(scrollYProgress, [0, 0.5], ['0%', '22%']);
  const travelerY = useTransform(scrollYProgress, [0, 0.5], ['0%', '30%']);
  const twilightOpacity = useTransform(scrollYProgress, [0.12, 0.38, 1], [0, 0.92, 1]);

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#0b0d1e] pointer-events-none select-none">
      {/* ==================== SCENE 1: SUNSET MOUNTAIN HERO ==================== */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="absolute inset-0 will-change-transform"
      >
        {/* Sunset Sky Gradient (Coral -> Peach -> Violet -> Twilight Indigo) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, #4b3869 0%, #8e5470 18%, #e27a66 40%, #f5a97f 56%, #7d629c 76%, #24214d 100%)',
          }}
        />

        {/* Sun Halo Glow behind the right peaks */}
        <div
          className="absolute -top-[10%] right-[12%] w-[65vw] h-[65vw] rounded-full opacity-75"
          style={{
            background:
              'radial-gradient(circle, rgba(255,232,194,0.85) 0%, rgba(255,168,118,0.45) 35%, transparent 70%)',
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

          {/* Distant Misty Ridge */}
          <path
            d="M0 540 L180 430 L340 490 L520 380 L700 460 L880 310 L1080 210 L1240 290 L1440 230 L1440 900 L0 900 Z"
            fill="url(#shadowSlope)"
            opacity="0.7"
          />

          {/* Main Glowing Sunlit Peak (Right) */}
          <path
            d="M660 520 L860 350 L1045 205 L1190 275 L1330 225 L1440 290 L1440 680 L660 680 Z"
            fill="url(#sunlitPeak)"
          />
          {/* Shaded Left Face of Main Peak */}
          <path
            d="M660 520 L860 350 L1045 205 L990 420 L890 560 L660 640 Z"
            fill="#483a73"
            opacity="0.72"
          />

          {/* Lake & Reflections */}
          <rect x="0" y="620" width="1440" height="280" fill="url(#lakeGrad)" />
          <ellipse cx="1040" cy="705" rx="220" ry="18" fill="#ffd3a5" opacity="0.22" />
          <ellipse cx="420" cy="740" rx="180" ry="12" fill="#f5a97f" opacity="0.16" />

          {/* Floating Valley Mist */}
          <path
            d="M0 600 Q360 570 720 605 T1440 590 L1440 650 L0 650 Z"
            fill="#f7b292"
            opacity="0.2"
          />
        </motion.svg>

        {/* Midground Twilight Hills + Soaring Birds */}
        <motion.svg
          style={{ y: mountainMidY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          {/* Left Midground Ridge */}
          <path
            d="M0 570 Q210 500 450 610 T860 660 L860 900 L0 900 Z"
            fill="#272152"
            opacity="0.92"
          />
          {/* Right Shoreline */}
          <path
            d="M620 710 Q950 645 1440 590 L1440 900 L620 900 Z"
            fill="#1f1a45"
          />

          {/* Animated Soaring Cranes / Birds */}
          <g stroke="#fff3e0" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.88">
            <animateTransform
              attributeName="transform"
              type="translate"
              values="0,0; 18,-10; 0,0"
              dur="9s"
              repeatCount="indefinite"
            />
            <path d="M560 320 Q572 308 584 320 Q596 308 608 320" />
            <path d="M630 295 Q640 285 650 295 Q660 285 670 295" />
            <path d="M700 330 Q709 321 718 330 Q727 321 736 330" />
            <path d="M780 280 Q791 268 802 280 Q813 268 824 280" />
            <path d="M845 315 Q853 307 861 315 Q869 307 877 315" />
          </g>
        </motion.svg>

        {/* Foreground Grass Cliff & Anime Traveler Silhouette (Right Side) */}
        <motion.svg
          style={{ y: travelerY }}
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          {/* Foreground Cliff Slope */}
          <path
            d="M0 845 Q380 790 780 720 Q1120 655 1440 565 L1440 900 L0 900 Z"
            fill="#111029"
          />

          {/* Stylized Grass Blades */}
          <g fill="#1c1942">
            <path d="M980 700 Q970 640 950 600 Q980 640 995 700 Z" />
            <path d="M1010 695 Q1015 625 1035 585 Q1025 635 1025 695 Z" />
            <path d="M1050 685 Q1040 615 1025 570 Q1055 620 1066 685 Z" />
            <path d="M1320 610 Q1310 545 1295 505 Q1325 550 1335 610 Z" />
            <path d="M1360 595 Q1375 530 1395 495 Q1380 545 1375 595 Z" />
          </g>

          {/* Anime Wanderer / Traveler (Hat, Cloak & Staff) */}
          <g transform="translate(1155, 455)">
            {/* Walking Staff */}
            <line x1="-18" y1="35" x2="-40" y2="205" stroke="#2c244f" strokeWidth="5" strokeLinecap="round" />
            {/* Flowing Cloak */}
            <path d="M18 58 Q-12 105 -20 178 L66 188 Q74 115 50 58 Z" fill="#171436" />
            {/* Warm Rim-Lit Cloak Accent */}
            <path d="M44 62 Q68 112 62 178 L48 178 Q52 115 36 62 Z" fill="#c26747" opacity="0.85" />
            {/* Backpack */}
            <rect x="-8" y="64" width="28" height="44" rx="8" fill="#5e3a47" />
            {/* Traditional Bamboo Hat (Kasa) */}
            <path d="M-26 52 Q28 8 82 52 Q28 62 -26 52 Z" fill="#d99b5e" />
            <path d="M-26 52 Q28 32 82 52 Q28 62 -26 52 Z" fill="#8f5438" opacity="0.6" />
          </g>
        </motion.svg>
      </motion.div>

      {/* ==================== SCENE 2: TWILIGHT WATERFALL & MIST (ON SCROLL) ==================== */}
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

        {/* Cascading Waterfall & Light Shafts */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 w-full h-full opacity-55"
        >
          <defs>
            <linearGradient id="waterfallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.65" />
              <stop offset="60%" stopColor="#60a5fa" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#1e293b" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="beamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5a97f" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#f5a97f" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Left Cliff Silhouette */}
          <path d="M0 0 L240 0 Q210 380 180 900 L0 900 Z" fill="#090b18" />
          {/* Right Cliff Silhouette */}
          <path d="M1220 0 L1440 0 L1440 900 L1180 900 Q1210 420 1220 0 Z" fill="#090b18" />

          {/* Diagonal Sunbeams */}
          <polygon points="320,0 520,0 980,900 680,900" fill="url(#beamGrad)" />
          <polygon points="640,0 780,0 1240,900 1020,900" fill="url(#beamGrad)" />

          {/* Waterfall Stream */}
          <rect x="245" y="0" width="160" height="820" fill="url(#waterfallGrad)" />
          <g stroke="#e0f2fe" strokeWidth="2" opacity="0.35">
            <line x1="275" y1="0" x2="275" y2="750">
              <animate attributeName="y1" values="-120;200;-120" dur="4s" repeatCount="indefinite" />
            </line>
            <line x1="325" y1="0" x2="325" y2="780">
              <animate attributeName="y1" values="-60;260;-60" dur="3.2s" repeatCount="indefinite" />
            </line>
            <line x1="370" y1="0" x2="370" y2="740">
              <animate attributeName="y1" values="-160;180;-160" dur="4.6s" repeatCount="indefinite" />
            </line>
          </g>

          {/* Waterfall Base Mist */}
          <ellipse cx="325" cy="820" rx="220" ry="42" fill="#93c5fd" opacity="0.15" />
        </svg>
      </motion.div>

      {/* Subtle Left-side Readability Scrim (keeps right-side mountains & traveler vivid) */}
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
