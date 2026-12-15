/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue } from 'framer-motion';
import { CursorMode } from '../types';

const CURSOR_LABELS: Record<string, string> = {
  inspect: 'View',
  launch: 'Open',
  copy: 'Copy',
  chat: 'Ask',
};

const InteractiveCursor: React.FC = () => {
  const [cursorMode, setCursorMode] = useState<CursorMode>('default');
  const [cursorText, setCursorText] = useState<string>('');
  const [enabled, setEnabled] = useState<boolean>(false);

  const modeRef = useRef<CursorMode>('default');
  const textRef = useRef<string>('');

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { damping: 32, stiffness: 550, mass: 0.08 });
  const smoothY = useSpring(mouseY, { damping: 32, stiffness: 550, mass: 0.08 });

  const trailX = useSpring(mouseX, { damping: 26, stiffness: 280, mass: 0.15 });
  const trailY = useSpring(mouseY, { damping: 26, stiffness: 280, mass: 0.15 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const updateMode = (nextMode: CursorMode, nextText: string) => {
      if (modeRef.current !== nextMode) {
        modeRef.current = nextMode;
        setCursorMode(nextMode);
      }
      if (textRef.current !== nextText) {
        textRef.current = nextText;
        setCursorText(nextText);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      if (!target) {
        updateMode('default', '');
        return;
      }

      const cursorEl = target.closest('[data-cursor]');
      if (cursorEl) {
        const attr = cursorEl.getAttribute('data-cursor') as CursorMode;
        updateMode(attr, CURSOR_LABELS[attr] || '');
        return;
      }

      const isClickable = target.closest('button, a, [role="button"]');
      updateMode(isClickable ? 'hover' : 'default', '');
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  const isSpecial = cursorMode !== 'default' && cursorMode !== 'hover';
  const isHover = cursorMode === 'hover';

  return (
    <div className="hidden lg:block pointer-events-none fixed inset-0 z-[99999] overflow-hidden">
      {/* Outer Artistic Ring (GPU-only scale & opacity) */}
      <motion.div
        className="absolute w-7 h-7 rounded-full border border-[#c26747]/40 pointer-events-none will-change-transform"
        style={{
          x: trailX,
          y: trailY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isSpecial ? 2.3 : isHover ? 1.55 : 1,
          opacity: isSpecial ? 0.7 : isHover ? 0.5 : 0.3,
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 28 }}
      />

      {/* Main Cursor Core */}
      <motion.div
        className="absolute flex items-center justify-center pointer-events-none will-change-transform"
        style={{
          x: smoothX,
          y: smoothY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: isSpecial ? 1 : isHover ? 1.6 : 1,
            backgroundColor: isSpecial ? '#c26747' : '#f5f2eb',
          }}
          transition={{ duration: 0.14 }}
          style={{
            width: isSpecial ? 52 : 8,
            height: isSpecial ? 52 : 8,
          }}
          className="rounded-full flex items-center justify-center shadow-sm"
        >
          {cursorText && (
            <span className="text-[10px] font-sans font-semibold text-[#0e0d0c] tracking-wider uppercase px-1 select-none text-center">
              {cursorText}
            </span>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
};

export default InteractiveCursor;
