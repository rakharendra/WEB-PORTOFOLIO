// [FRONTEND CHANGE START: 3D Tilt & Parallax Photo Card with Diagonal Glass Light Sweep]
'use client';

import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export default function TiltPhotoCard({
  src = '/rakha-monokrom.png',
  alt = 'Rakha Rendra Portrait',
  className = '',
}) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50 });

  // Normalized mouse coordinates from -0.5 to 0.5
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring physics for natural tilt feel
  const springConfig = { stiffness: 220, damping: 18, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [9, -9]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-9, 9]), springConfig);

  // Subtle image parallax shift in opposite direction
  const imgTranslateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [6, -6]), springConfig);
  const imgTranslateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), springConfig);

  const handleMouseMove = useCallback((e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width;
    const yPct = (e.clientY - rect.top) / rect.height;

    // Set normalized values (-0.5 to 0.5)
    mouseX.set(xPct - 0.5);
    mouseY.set(yPct - 0.5);

    // Dynamic specular glare coordinate
    setGlarePos({ x: xPct * 100, y: yPct * 100 });
  }, [mouseX, mouseY]);

  const handleMouseEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  }, [mouseX, mouseY]);

  return (
    <div
      style={{ perspective: 1000 }}
      className={`relative w-full select-none ${className}`}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isHovered ? 1.025 : 1,
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="relative rounded-3xl overflow-hidden w-full aspect-[4/5] bg-[#0A0F1D] border border-white/10 hover:border-brand-blue/40 shadow-[0_20px_50px_rgba(0,0,0,0.55)] hover:shadow-[0_25px_60px_rgba(17,158,246,0.25)] transition-[border-color,box-shadow] duration-500 cursor-pointer will-change-transform"
      >
        {/* Parallax Image Layer */}
        <motion.div
          style={{
            x: imgTranslateX,
            y: imgTranslateY,
            scale: 1.06,
          }}
          className="w-full h-full will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            className="w-full h-full object-cover select-none pointer-events-none"
            loading="lazy"
          />
        </motion.div>

        {/* 1. Diagonal Glass Light Sweep (Triggered on hover with smooth transition) */}
        <div
          className={`absolute inset-0 pointer-events-none overflow-hidden rounded-3xl transition-opacity duration-300 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {/* Diagonal Sheen Beam that sweeps across the card */}
          <div
            className={`absolute -inset-[100%] w-[300%] h-[300%] bg-gradient-to-r from-transparent via-white/15 to-transparent -rotate-45 transform transition-transform duration-1000 ease-out pointer-events-none ${
              isHovered ? 'translate-x-[60%] translate-y-[60%]' : '-translate-x-[60%] -translate-y-[60%]'
            }`}
          />
        </div>

        {/* 2. Interactive Specular Cursor Glare (Follows mouse position for realistic 3D sheen) */}
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(circle 180px at ${glarePos.x}% ${glarePos.y}%, rgba(255, 255, 255, 0.16) 0%, rgba(17, 158, 246, 0.08) 40%, transparent 80%)`,
          }}
        />

        {/* Subtle Edge Highlight Ring */}
        <div className="absolute inset-0 rounded-3xl border border-white/[0.08] pointer-events-none" />
      </motion.div>
    </div>
  );
}
// [FRONTEND CHANGE END: 3D Tilt & Parallax Photo Card with Diagonal Glass Light Sweep]