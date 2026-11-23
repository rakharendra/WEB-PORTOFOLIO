// [FRONTEND CHANGE START: Interactive Magnetic Dot Matrix Background Canvas]
'use client';

import React, { useEffect, useRef } from 'react';

const Sparks = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse coordinates (default off-screen)
    const mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000, active: false };

    // Grid configuration
    const spacing = 22; // Dense dot matrix spacing
    const magnetRadius = 145; // Area of magnetic influence around cursor
    const magnetPullStrength = 0.48; // Pull multiplier towards cursor

    let dots = [];

    const initDots = () => {
      dots = [];
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const originX = c * spacing;
          const originY = r * spacing;
          dots.push({
            originX,
            originY,
            x: originX,
            y: originY,
            currentAlpha: 0.22,
            currentRadius: 0.9,
          });
        }
      }
    };

    initDots();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initDots();
    };

    const handleMouseMove = (e) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      // Smooth lerp mouse tracking
      mouse.x += (mouse.targetX - mouse.x) * 0.22;
      mouse.y += (mouse.targetY - mouse.y) * 0.22;

      ctx.clearRect(0, 0, width, height);

      const len = dots.length;
      for (let i = 0; i < len; i++) {
        const dot = dots[i];

        // Distance from cursor to dot origin
        const dx = mouse.x - dot.originX;
        const dy = mouse.y - dot.originY;
        const dist = Math.hypot(dx, dy);

        let targetX = dot.originX;
        let targetY = dot.originY;
        let targetAlpha = 0.22;
        let targetRadius = 0.9;
        let isMagnetized = false;

        if (dist < magnetRadius && mouse.active) {
          isMagnetized = true;
          // Non-linear falloff (strongest close to cursor)
          const normDist = 1 - dist / magnetRadius;
          const pull = Math.pow(normDist, 1.8) * magnetPullStrength;

          targetX = dot.originX + dx * pull;
          targetY = dot.originY + dy * pull;

          // Light up dynamically when pulled by magnet
          targetAlpha = 0.25 + 0.65 * normDist;
          targetRadius = 0.9 + 1.1 * normDist;
        }

        // Smooth spring physics back to grid or pull
        dot.x += (targetX - dot.x) * 0.18;
        dot.y += (targetY - dot.y) * 0.18;
        dot.currentAlpha += (targetAlpha - dot.currentAlpha) * 0.16;
        dot.currentRadius += (targetRadius - dot.currentRadius) * 0.16;

        // Draw dot
        ctx.beginPath();
        ctx.arc(dot.x, dot.y, dot.currentRadius, 0, Math.PI * 2);
        if (isMagnetized) {
          ctx.fillStyle = `rgba(220, 248, 255, ${dot.currentAlpha})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${dot.currentAlpha})`;
        }
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none select-none z-0">
      <canvas
        ref={canvasRef}
        className="w-full h-full block"
      />
      {/* Soft vignette overlay so dots fade smoothly towards edges and bottom */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#04070D_95%)] pointer-events-none" />
    </div>
  );
};

export default Sparks;
// [FRONTEND CHANGE END: Interactive Magnetic Dot Matrix Background Canvas]