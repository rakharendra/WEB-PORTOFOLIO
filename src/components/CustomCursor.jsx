// [FRONTEND CHANGE START: Dedicated Water Ripples Cursor without tip dot]
'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const [ripples, setRipples] = useState([]);
  const lastSpawnPos = useRef({ x: -200, y: -200 });

  useEffect(() => {
    // Disable on touch-only devices
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
      return;
    }

    const spawnRipple = (x, y, isClick = false) => {
      const id = Date.now() + Math.random();
      const newRipple = {
        id,
        x,
        y,
        size: isClick ? 32 : 22,
        borderWidth: isClick ? 2 : 1.5,
        duration: isClick ? 850 : 750,
      };

      setRipples((prev) => [...prev.slice(-14), newRipple]);

      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, newRipple.duration);
    };

    const onMouseMove = (e) => {
      const dist = Math.hypot(
        e.clientX - lastSpawnPos.current.x,
        e.clientY - lastSpawnPos.current.y
      );

      if (dist > 28) {
        spawnRipple(e.clientX, e.clientY, false);
        lastSpawnPos.current.x = e.clientX;
        lastSpawnPos.current.y = e.clientY;
      }
    };

    const onMouseDown = (e) => {
      spawnRipple(e.clientX, e.clientY, true);
      setTimeout(() => spawnRipple(e.clientX, e.clientY, true), 80);
      setTimeout(() => spawnRipple(e.clientX, e.clientY, true), 160);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none select-none z-[9998] overflow-hidden" aria-hidden="true">
      {ripples.map((r) => (
        <div
          key={r.id}
          className="absolute rounded-full pointer-events-none -translate-x-1/2 -translate-y-1/2 animate-pink-water-ripple"
          style={{
            left: `${r.x}px`,
            top: `${r.y}px`,
            width: `${r.size}px`,
            height: `${r.size}px`,
            border: `${r.borderWidth}px solid rgba(250, 97, 134, 0.85)`,
            background: 'radial-gradient(circle, rgba(250, 97, 134, 0.28) 0%, rgba(250, 97, 134, 0.08) 45%, transparent 70%)',
            boxShadow: '0 0 16px rgba(250, 97, 134, 0.45)',
          }}
        />
      ))}
    </div>
  );
}
// [FRONTEND CHANGE END: Dedicated Water Ripples Cursor without tip dot]