'use client';

import { useEffect, useRef, useState } from 'react';

export default function TiltPhotoCard({
  src = '/rakha.jpeg',
  alt = 'Foto Rakha Rendra',
  className = '',
}) {
  const cardRef = useRef(null);
  const [isActive, setIsActive] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    imgX: 0,
    imgY: 0,
    glareX: 50,
    glareY: 50,
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (event) => setPrefersReducedMotion(event.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  const handlePointerMove = (event) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (event.clientX - rect.left) / rect.width;
    const yPct = (event.clientY - rect.top) / rect.height;

    const nx = xPct - 0.5;
    const ny = yPct - 0.5;

    setTilt({
      rotateX: ny * -14,
      rotateY: nx * 14,
      imgX: nx * -10,
      imgY: ny * -10,
      glareX: xPct * 100,
      glareY: yPct * 100,
    });
  };

  const handlePointerEnter = () => {
    setIsActive(true);
  };

  const handlePointerLeave = () => {
    setIsActive(false);
    setTilt({
      rotateX: 0,
      rotateY: 0,
      imgX: 0,
      imgY: 0,
      glareX: 50,
      glareY: 50,
    });
  };

  return (
    <div style={{ perspective: '1000px' }} className={`w-full max-w-[300px] sm:max-w-[340px] lg:max-w-full mx-auto select-none ${className}`}>
      <div
        ref={cardRef}
        data-magnetic
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        onClick={() => setIsActive((prev) => !prev)}
        style={{
          transform: prefersReducedMotion
            ? 'none'
            : `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg) scale(${isActive ? 1.03 : 1})`,
          transition: isActive
            ? 'transform 120ms ease-out, border-color 300ms ease, box-shadow 300ms ease'
            : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1), border-color 300ms ease, box-shadow 300ms ease',
        }}
        className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/20 bg-white/[0.04] backdrop-blur-md shadow-[0_18px_45px_rgba(0,0,0,0.55),inset_0_1px_1px_rgba(255,255,255,0.22)] hover:border-[#FFC480]/55 hover:shadow-[0_22px_55px_rgba(235,118,36,0.26)] cursor-pointer will-change-transform"
      >
        {/* Foto dengan parallax berlawanan arah */}
        <div
          style={{
            transform: prefersReducedMotion
              ? 'none'
              : `translate3d(${tilt.imgX.toFixed(2)}px, ${tilt.imgY.toFixed(2)}px, 0) scale(1.07)`,
            transition: isActive
              ? 'transform 120ms ease-out'
              : 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
          className="h-full w-full will-change-transform"
        >
          <img
            src={src}
            alt={alt}
            className="h-full w-full object-cover object-top pointer-events-none select-none"
          />
        </div>

        {/* Sapuan cahaya kaca diagonal saat hover/tap */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 overflow-hidden rounded-2xl transition-opacity duration-300 ${
            isActive ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div
            className={`pointer-events-none absolute -inset-[100%] h-[300%] w-[300%] -rotate-45 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out ${
              isActive ? 'translate-x-[55%] translate-y-[55%]' : '-translate-x-[55%] -translate-y-[55%]'
            }`}
          />
        </div>

        {/* Sorot cahaya tembaga mengikuti posisi kursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
          style={{
            opacity: isActive && !prefersReducedMotion ? 1 : 0,
            background: `radial-gradient(circle 160px at ${tilt.glareX}% ${tilt.glareY}%, rgba(255, 224, 181, 0.24) 0%, rgba(235, 118, 36, 0.12) 45%, transparent 80%)`,
          }}
        />
      </div>
    </div>
  );
}
