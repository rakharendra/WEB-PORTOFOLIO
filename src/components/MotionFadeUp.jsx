// [FRONTEND CHANGE START: Framer Motion In-View Fade-Up Component for Subtitles and Section Content]
'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function MotionFadeUp({
  children,
  className = '',
  delay = 0.1,
  duration = 0.65,
  y = 25,
  as: Tag = 'div',
  ...props
}) {
  const Component = motion[Tag] || motion.div;

  return (
    <Component
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: false, amount: 0.2 }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
      {...props}
    >
      {children}
    </Component>
  );
}
// [FRONTEND CHANGE END: Framer Motion In-View Fade-Up Component for Subtitles and Section Content]