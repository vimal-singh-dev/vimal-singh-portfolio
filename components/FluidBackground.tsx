/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'framer-motion';

const FluidBackground: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0e0d0c] pointer-events-none">
      {/* Pre-feathered Radial Gradient 1: Warm Terracotta (no expensive GPU blur pass) */}
      <motion.div
        className="absolute top-[-12%] right-[-8%] w-[55vw] h-[55vw] rounded-full opacity-[0.16] will-change-transform"
        style={{ background: 'radial-gradient(circle, rgba(217,119,6,0.9) 0%, rgba(194,103,71,0.45) 35%, transparent 70%)' }}
        animate={{
          x: [0, -24, 16, 0],
          y: [0, 24, -16, 0],
        }}
        transition={{
          duration: 28,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Pre-feathered Radial Gradient 2: Warm Sand / Ochre */}
      <motion.div
        className="absolute top-[38%] left-[-12%] w-[60vw] h-[60vw] rounded-full opacity-[0.11] will-change-transform"
        style={{ background: 'radial-gradient(circle, rgba(233,196,106,0.85) 0%, rgba(176,137,104,0.4) 35%, transparent 70%)' }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -20, 28, 0],
        }}
        transition={{
          duration: 34,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Pre-feathered Radial Gradient 3: Muted Olive / Sage */}
      <motion.div
        className="absolute bottom-[-15%] right-[18%] w-[50vw] h-[50vw] rounded-full opacity-[0.09] will-change-transform"
        style={{ background: 'radial-gradient(circle, rgba(127,156,123,0.8) 0%, rgba(62,92,70,0.35) 40%, transparent 72%)' }}
        animate={{
          x: [0, -28, 20, 0],
          y: [0, 24, -24, 0],
        }}
        transition={{
          duration: 32,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />

      {/* Subtle Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0e0d0c]/40 via-transparent to-[#0e0d0c]/80" />
    </div>
  );
};

export default FluidBackground;
