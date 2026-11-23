// [FRONTEND CHANGE START: Lenis Smooth Scroll Provider Integrated with GSAP ScrollTrigger]
'use client';

import React, { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function SmoothScroll({ children }) {
  useEffect(() => {
    // Pastikan ScrollTrigger terdaftar di GSAP
    gsap.registerPlugin(ScrollTrigger);

    // Inisialisasi Lenis Smooth Scroll
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Simpan instance Lenis di window agar dapat dipanggil oleh Navbar dan ScrollToTop
    window.__lenis = lenis;

    // Sinkronisasi event scroll Lenis ke GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    // Sinkronisasi putaran animasi GSAP ticker dengan Lenis RAF
    const tickerUpdate = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerUpdate);
    gsap.ticker.lagSmoothing(0);

    return () => {
      delete window.__lenis;
      lenis.destroy();
      gsap.ticker.remove(tickerUpdate);
    };
  }, []);

  return <>{children}</>;
}
// [FRONTEND CHANGE END: Lenis Smooth Scroll Provider Integrated with GSAP ScrollTrigger]