// [FRONTEND CHANGE START: Framer Motion Card Component with Smooth In-View Entrance & Hover Physics]
'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function MotionCard({
  children,
  className = '',
  delay = 0,
  glowColor = 'rgba(250, 97, 134, 0.16)',
  ...props
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{
        y: -7,
        scale: 1.015,
        borderColor: 'rgba(255, 255, 255, 0.25)',
        boxShadow: `0 20px 40px -12px ${glowColor}`,
        transition: { duration: 0.25, ease: 'easeOut' },
      }}
      whileTap={{ scale: 0.985 }}
      className={`relative rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md transition-colors duration-300 ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
// [FRONTEND CHANGE END: Framer Motion Card Component with Smooth In-View Entrance & Hover Physics]