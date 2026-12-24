'use client';

import { useEffect, useRef } from 'react';

export default function MagneticDotField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = reducedMotionQuery.matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let animationFrameId = null;
    let dots = [];

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    };

    const light = {
      x: width / 2,
      y: height / 2,
      alpha: 0,
    };

    const buildDots = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const spacing = width < 640 ? 24 : 28;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;
      const offsetX = (width - (cols - 1) * spacing) / 2;
      const offsetY = (height - (rows - 1) * spacing) / 2;

      dots = [];
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const baseX = offsetX + col * spacing;
          const baseY = offsetY + row * spacing;
          dots.push({
            baseX,
            baseY,
            x: baseX,
            y: baseY,
          });
        }
      }
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = 'rgba(245, 239, 234, 0.065)';
      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        ctx.beginPath();
        ctx.arc(dot.baseX, dot.baseY, 1.0, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const renderFrame = () => {
      ctx.clearRect(0, 0, width, height);

      if (pointer.active) {
        if (light.alpha < 0.02) {
          light.x = pointer.x;
          light.y = pointer.y;
        } else {
          light.x += (pointer.x - light.x) * 0.18;
          light.y += (pointer.y - light.y) * 0.18;
        }
        light.alpha += (1 - light.alpha) * 0.12;
      } else {
        light.alpha += (0 - light.alpha) * 0.08;
      }

      if (light.alpha > 0.01) {
        const lightRadius = width < 640 ? 170 : 240;
        const glowGradient = ctx.createRadialGradient(
          light.x,
          light.y,
          0,
          light.x,
          light.y,
          lightRadius
        );
        glowGradient.addColorStop(0, `rgba(255, 224, 181, ${(0.14 * light.alpha).toFixed(3)})`);
        glowGradient.addColorStop(0.35, `rgba(235, 118, 36, ${(0.085 * light.alpha).toFixed(3)})`);
        glowGradient.addColorStop(0.68, `rgba(182, 74, 20, ${(0.03 * light.alpha).toFixed(3)})`);
        glowGradient.addColorStop(1, 'rgba(4, 2, 2, 0)');
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(light.x, light.y, lightRadius, 0, Math.PI * 2);
        ctx.fill();

        const coreRadius = width < 640 ? 34 : 46;
        const coreGradient = ctx.createRadialGradient(
          light.x,
          light.y,
          0,
          light.x,
          light.y,
          coreRadius
        );
        coreGradient.addColorStop(0, `rgba(255, 245, 232, ${(0.13 * light.alpha).toFixed(3)})`);
        coreGradient.addColorStop(1, 'rgba(255, 245, 232, 0)');
        ctx.fillStyle = coreGradient;
        ctx.beginPath();
        ctx.arc(light.x, light.y, coreRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      const magnetRadius = width < 640 ? 125 : 170;
      const maxPull = width < 640 ? 18 : 26;

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];
        let targetX = dot.baseX;
        let targetY = dot.baseY;
        let intensity = 0;

        if (pointer.active) {
          const dx = pointer.x - dot.baseX;
          const dy = pointer.y - dot.baseY;
          const dist = Math.hypot(dx, dy);

          if (dist < magnetRadius && dist > 0.001) {
            const factor = Math.pow(1 - dist / magnetRadius, 1.5);
            const pull = Math.min(dist * 0.45, factor * maxPull);
            targetX = dot.baseX + (dx / dist) * pull;
            targetY = dot.baseY + (dy / dist) * pull;
            intensity = factor;
          }
        }

        dot.x += (targetX - dot.x) * 0.14;
        dot.y += (targetY - dot.y) * 0.14;

        const r = Math.round(245 - intensity * 6);
        const g = Math.round(239 - intensity * 106);
        const b = Math.round(234 - intensity * 163);
        const alpha = 0.065 + intensity * 0.34;
        const radius = 1.0 + intensity * 0.75;

        ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      animationFrameId = window.requestAnimationFrame(renderFrame);
    };

    const start = () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
        animationFrameId = null;
      }
      buildDots();
      if (prefersReducedMotion) {
        drawStatic();
      } else {
        animationFrameId = window.requestAnimationFrame(renderFrame);
      }
    };

    const handlePointerMove = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const handleMotionChange = (event) => {
      prefersReducedMotion = event.matches;
      start();
    };

    start();

    window.addEventListener('resize', start);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);
    reducedMotionQuery.addEventListener('change', handleMotionChange);

    return () => {
      if (animationFrameId !== null) {
        window.cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', start);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
      reducedMotionQuery.removeEventListener('change', handleMotionChange);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[1]"
    />
  );
}
