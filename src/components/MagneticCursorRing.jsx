'use client';

import { useEffect, useRef } from 'react';

const INTERACTIVE_SELECTOR = 'a, button, [role="button"], [data-magnetic]';

export default function MagneticCursorRing() {
  const ringRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!finePointer.matches || reducedMotion.matches) return undefined;

    const ring = ringRef.current;
    if (!ring) return undefined;

    let rafId = null;
    let visible = false;
    let scale = 0.6;
    let targetScale = 0.6;
    const pos = { x: -100, y: -100 };
    const target = { x: -100, y: -100 };

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      scale += (targetScale - scale) * 0.18;

      const el = ringRef.current;
      if (el) {
        el.style.transform = `translate3d(${(pos.x - 18).toFixed(2)}px, ${(pos.y - 18).toFixed(2)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = visible ? '1' : '0';
      }

      const stillMoving =
        Math.abs(target.x - pos.x) > 0.05 ||
        Math.abs(target.y - pos.y) > 0.05 ||
        Math.abs(targetScale - scale) > 0.002;

      if (stillMoving) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) rafId = requestAnimationFrame(tick);
    };

    const handlePointerMove = (event) => {
      const targetEl =
        event.target instanceof Element
          ? event.target.closest(INTERACTIVE_SELECTOR)
          : null;

      if (targetEl) {
        const rect = targetEl.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const isMagnetic = targetEl.hasAttribute('data-magnetic');
        const pull = isMagnetic ? 0.22 : 0.16;

        target.x = event.clientX + (cx - event.clientX) * pull;
        target.y = event.clientY + (cy - event.clientY) * pull;
        targetScale = isMagnetic ? 1.35 : 1.1;

        if (!visible) {
          pos.x = target.x;
          pos.y = target.y;
        }
        visible = true;
      } else {
        visible = false;
        targetScale = 0.6;
      }

      schedule();
    };

    const handlePointerLeave = () => {
      visible = false;
      schedule();
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);
    window.addEventListener('blur', handlePointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
      window.removeEventListener('blur', handlePointerLeave);
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] h-9 w-9 rounded-full border border-[#FFC480]/70 bg-[#FFC480]/10 opacity-0 shadow-[0_0_18px_rgba(235,118,36,0.45)] backdrop-blur-[1px] transition-opacity duration-200 ease-out will-change-transform"
    />
  );
}
