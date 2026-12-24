'use client';

import { useEffect, useRef, useState } from 'react';
import Navbar from './Navbar';
import MagneticDotField from './MagneticDotField';
import MagneticCursorRing from './MagneticCursorRing';
import SideProgress from './SideProgress';
import AboutSection from './AboutSection';

const titleLetters = [
  { char: 'P', color: '#F7F2EE', glow: 'rgba(247, 242, 238, 0.24)' },
  { char: 'O', color: '#F7F2EE', glow: 'rgba(247, 242, 238, 0.24)' },
  { char: 'R', color: '#F7F2EE', glow: 'rgba(247, 242, 238, 0.24)' },
  { char: 'T', color: '#F6ECE4', glow: 'rgba(246, 236, 228, 0.25)' },
  { char: 'O', color: '#F4D7C1', glow: 'rgba(244, 215, 193, 0.26)' },
  { char: 'F', color: '#F2BE9C', glow: 'rgba(242, 190, 156, 0.28)' },
  { char: 'O', color: '#EF9F6F', glow: 'rgba(239, 159, 111, 0.30)' },
  { char: 'L', color: '#EB864B', glow: 'rgba(235, 134, 75, 0.32)' },
  { char: 'I', color: '#E5702F', glow: 'rgba(229, 112, 47, 0.34)' },
  { char: 'O', color: '#DF6424', glow: 'rgba(223, 100, 36, 0.36)' },
];

const placeholderSections = [
  {
    id: 'services',
    title: 'Layanan',
    accent: 'Kreatif',
    description:
      'Segera hadir. Rincian layanan Design Graphic, UI/UX Design, dan Web Development akan ditampilkan di sini.',
  },
  {
    id: 'portfolio',
    title: 'Pilihan',
    accent: 'Portofolio',
    description:
      'Segera hadir. Kumpulan proyek terpilih beserta studi kasus desain dan pengembangan web akan ditampilkan di sini.',
  },
  {
    id: 'contact',
    title: 'Hubungi',
    accent: 'Saya',
    description:
      'Segera hadir. Informasi kontak dan saluran kolaborasi akan tersedia di bagian ini.',
  },
];

export default function PortfolioContent() {
  const [activeSection, setActiveSection] = useState('home');
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const glowRef = useRef(null);
  const topPillsRef = useRef(null);
  const bottomPillsRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    let rafId = null;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const tick = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (titleRef.current) {
        titleRef.current.style.transform = `translate3d(${(current.x * -18).toFixed(2)}px, ${(current.y * -12).toFixed(2)}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${(current.x * 26).toFixed(2)}px, ${(current.y * 18).toFixed(2)}px, 0)`;
      }
      if (topPillsRef.current) {
        topPillsRef.current.style.transform = `translate3d(${(current.x * 10).toFixed(2)}px, ${(current.y * 8).toFixed(2)}px, 0)`;
      }
      if (bottomPillsRef.current) {
        bottomPillsRef.current.style.transform = `translate3d(${(current.x * -8).toFixed(2)}px, ${(current.y * -6).toFixed(2)}px, 0)`;
      }

      const stillMoving =
        Math.abs(target.x - current.x) > 0.001 ||
        Math.abs(target.y - current.y) > 0.001;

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
      const rect = hero.getBoundingClientRect();
      target.x = (event.clientX - rect.left) / rect.width - 0.5;
      target.y = (event.clientY - rect.top) / rect.height - 0.5;
      schedule();
    };

    const handlePointerLeave = () => {
      target.x = 0;
      target.y = 0;
      schedule();
    };

    hero.addEventListener('pointermove', handlePointerMove, { passive: true });
    hero.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      hero.removeEventListener('pointermove', handlePointerMove);
      hero.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, []);

  useEffect(() => {
    const ids = ['home', 'about', 'services', 'portfolio', 'contact'];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.45 }
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full overflow-x-hidden bg-surface-bg text-text-main">
      {/* Background dot magnetik + efek cahaya kursor */}
      <MagneticDotField />
      <MagneticCursorRing />
      <SideProgress
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <Navbar
        activeSection={activeSection}
        onSelectSection={setActiveSection}
      />

      <main className="relative z-10">
        {/* Wrapper menyatu untuk Beranda & Tentang agar gradien oranye tidak terputus celah hitam */}
        <div className="relative w-full overflow-x-clip">
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 select-none will-change-transform"
          >
            <div
              className="absolute inset-x-0 top-[50vh] h-[115vh]"
              style={{
                background:
                  'radial-gradient(96% 48% at 62% 52%, rgba(212, 91, 24, 0.72) 0%, rgba(154, 56, 14, 0.48) 38%, rgba(74, 23, 6, 0.22) 68%, rgba(4, 2, 2, 0) 92%)',
                filter: 'blur(30px)',
              }}
            />
            <div
              className="absolute inset-x-0 top-[62vh] h-[88vh]"
              style={{
                background:
                  'radial-gradient(64% 48% at 54% 50%, rgba(255, 174, 66, 0.56) 0%, rgba(235, 118, 36, 0.36) 38%, rgba(154, 56, 14, 0.14) 68%, transparent 90%)',
                filter: 'blur(20px)',
              }}
            />
            <div
              className="absolute inset-x-0 top-[74vh] h-[64vh]"
              style={{
                background:
                  'radial-gradient(45% 44% at 52% 50%, rgba(255, 206, 120, 0.28) 0%, rgba(244, 155, 56, 0.16) 46%, transparent 82%)',
              }}
            />
            <svg
              className="animate-grain absolute inset-x-0 top-[52vh] h-[112vh] w-full opacity-[0.24] mix-blend-overlay will-change-transform"
              style={{
                maskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 32%, rgba(0,0,0,0.95) 62%, rgba(0,0,0,0) 100%)',
                WebkitMaskImage:
                  'linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.92) 32%, rgba(0,0,0,0.95) 62%, rgba(0,0,0,0) 100%)',
              }}
            >
              <filter id="home-about-copper-noise">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.9"
                  numOctaves="4"
                  stitchTiles="stitch"
                />
                <feColorMatrix type="saturate" values="0" />
              </filter>
              <rect width="100%" height="100%" filter="url(#home-about-copper-noise)" />
            </svg>
          </div>

          {/* SECTION 1: Beranda */}
          <section
            ref={heroRef}
            id="home"
            aria-labelledby="portfolio-hero-title"
            className="relative z-10 flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 sm:px-10 md:px-16 pt-24 pb-8"
          >
          <div className="relative z-10 inline-flex max-w-full flex-col">
            {/* Shape bidang atas */}
            <div ref={topPillsRef} className="will-change-transform">
              <div
                aria-label="Bidang keahlian"
                className="animate-home-fade relative z-20 mb-7 sm:mb-10 md:mb-12 flex w-full flex-wrap items-center justify-between gap-4 sm:px-1 md:-mx-4 md:w-[calc(100%+2rem)]"
                style={{ animationDelay: '520ms' }}
              >
              <span className="animate-pill-float-a inline-flex items-center gap-1.5 rounded-full bg-[#F4F1EA] px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium tracking-tight text-[#111111] ring-1 ring-white/40 shadow-[0_0_26px_rgba(244,241,234,0.42),0_10px_26px_rgba(0,0,0,0.45)] will-change-transform">
                <span aria-hidden="true" className="text-[9px] leading-none">
                  ▲
                </span>
                <span>Design Graphic</span>
              </span>

              <span className="animate-pill-float-b inline-flex items-center gap-1.5 rounded-full bg-[#EAA449] px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium tracking-tight text-[#111111] ring-1 ring-[#FFE0B2]/45 shadow-[0_0_28px_rgba(234,164,73,0.52),0_10px_26px_rgba(0,0,0,0.45)] will-change-transform">
                <span aria-hidden="true" className="text-[9px] leading-none">
                  ▲
                </span>
                <span>UI/UX</span>
              </span>
              </div>
            </div>

            {/* Wordmark utama PORTOFOLIO dengan animasi masuk huruf per huruf */}
            <h1
              ref={titleRef}
              id="portfolio-hero-title"
              aria-label="PORTOFOLIO"
              className="relative z-10 flex select-none font-sans font-bold uppercase tracking-[-0.03em] leading-[0.94] text-[clamp(2.2rem,11.2vw,9.25rem)] will-change-transform"
            >
              {titleLetters.map((item, index) => (
                <span
                  key={`${item.char}-${index}`}
                  aria-hidden="true"
                  className="animate-letter-sway inline-block will-change-transform"
                  style={{
                    '--enter-delay': `${index * 65}ms`,
                    '--sway-delay': `${900 + index * 90}ms`,
                    '--sway-rotate': index % 2 === 0 ? '1.3deg' : '-1.3deg',
                    color: item.color,
                    textShadow: `0 0 26px ${item.glow}`,
                    animationDuration: `0.62s, ${5.2 + (index % 3) * 0.5}s`,
                  }}
                >
                  {item.char}
                </span>
              ))}
            </h1>

            {/* Baris bawah: Web Dev (kiri), 2026 (tengah), dibuat oleh Rakha Rendra (kanan) */}
            <div ref={bottomPillsRef} className="will-change-transform">
              <div
                className="animate-home-fade relative z-20 mt-7 sm:mt-10 md:mt-12 grid w-full grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-[1fr_auto_1fr] md:items-center sm:px-1 md:-mx-4 md:w-[calc(100%+2rem)]"
                style={{ animationDelay: '640ms' }}
              >
              <span className="animate-pill-float-c order-2 md:order-1 inline-flex w-fit items-center gap-1.5 justify-self-start rounded-full bg-[#2663EB] px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium tracking-tight text-white ring-1 ring-[#93C5FD]/40 shadow-[0_0_28px_rgba(38,99,235,0.56),0_10px_26px_rgba(0,0,0,0.45)] will-change-transform">
                <span aria-hidden="true" className="text-[9px] leading-none">
                  ▲
                </span>
                <span>Web Dev</span>
              </span>

              <span className="animate-pill-float-d order-1 sm:col-span-2 md:col-span-1 md:order-2 inline-flex w-fit items-center gap-1.5 justify-self-center rounded-full bg-[#D9342A] px-3.5 py-1.5 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-medium tracking-tight text-white ring-1 ring-[#FCA5A5]/40 shadow-[0_0_28px_rgba(217,52,42,0.56),0_10px_26px_rgba(0,0,0,0.45)] will-change-transform">
                <span aria-hidden="true" className="text-[9px] leading-none">
                  ▲
                </span>
                <span>2026</span>
              </span>

              <p className="order-3 inline-flex items-baseline gap-1 justify-self-end whitespace-nowrap text-right leading-none">
                <span className="font-sans text-[11px] sm:text-xs font-normal text-text-muted">
                  dibuat oleh
                </span>
                <span className="font-sans text-xs sm:text-sm font-medium tracking-tight text-text-main">
                  Rakha
                </span>
                <span className="font-serif italic text-[13px] sm:text-base font-medium text-[#FFECD0]">
                  Rendra
                </span>
              </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Tentang (layout referensi + data dari web sebelumnya) */}
        <AboutSection />
        </div>

        {/* SECTION 3–5: Layanan, Portofolio, Kontak (tujuan nyata untuk seluruh menu navbar + aksen gradien oranye estetik) */}
        <div className="relative w-full overflow-x-clip">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 select-none"
          >
            <div
              className="absolute right-[-10%] top-[18%] h-[42%] w-[56%]"
              style={{
                background:
                  'radial-gradient(70% 70% at 60% 50%, rgba(212, 91, 24, 0.24) 0%, rgba(154, 56, 14, 0.12) 48%, rgba(4, 2, 2, 0) 82%)',
                filter: 'blur(34px)',
              }}
            />
            <div
              className="absolute left-[-8%] bottom-[4%] h-[40%] w-[58%]"
              style={{
                background:
                  'radial-gradient(75% 75% at 40% 60%, rgba(255, 174, 66, 0.22) 0%, rgba(188, 78, 22, 0.12) 48%, rgba(4, 2, 2, 0) 82%)',
                filter: 'blur(34px)',
              }}
            />
          </div>

          {placeholderSections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              aria-labelledby={`${section.id}-heading`}
              className="relative z-10 flex min-h-[45dvh] w-full flex-col items-center justify-center border-t border-white/10 px-5 sm:px-10 md:px-16 py-20 text-center"
            >
              <div className="relative z-10 max-w-xl space-y-4">
                <h2
                  id={`${section.id}-heading`}
                  className="font-sans text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-text-main"
                >
                  {section.title}{' '}
                  <span className="font-serif italic font-medium text-[#FFE0B5]">
                    {section.accent}
                  </span>
                </h2>
                <p className="font-sans text-sm sm:text-base leading-relaxed text-text-muted">
                  {section.description}
                </p>
              </div>
            </section>
          ))}
        </div>
      </main>
    </div>
  );
}
