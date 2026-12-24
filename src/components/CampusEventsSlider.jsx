'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

const HIMATIFA_EVENTS = [
  {
    name: 'Sound of Informatics',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Kaderisasi',
    year: '2025',
  },
  {
    name: 'PIBITI',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Seminar Nasional',
    year: '2026',
  },
  {
    name: 'Pekan Mahasiswa Baru',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Kaderisasi',
    year: '2026',
  },
  {
    name: 'Growth With Mentoring',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Kaderisasi',
    year: '2026',
  },
  {
    name: 'Inception',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Kompetisi Nasional',
    year: '2026',
  },
  {
    name: 'Insight',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Seminar Nasional',
    year: '2026',
  },
  {
    name: 'Pemilihan Umum Raya Informatika',
    org: 'HIMATIFA',
    role: 'Staf Dokumentasi & Publikasi',
    tag: 'Pemilihan Internal',
    year: '2026',
  },
];

export default function CampusEventsSlider() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [thumbWidth, setThumbWidth] = useState(100);

  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const momentumRef = useRef(null);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const stopMomentum = useCallback(() => {
    if (momentumRef.current !== null) {
      cancelAnimationFrame(momentumRef.current);
      momentumRef.current = null;
    }
  }, []);

  const startMomentum = useCallback(() => {
    const step = () => {
      const el = scrollRef.current;
      if (!el) {
        momentumRef.current = null;
        return;
      }
      velocityRef.current *= 0.94;
      if (Math.abs(velocityRef.current) < 0.15) {
        momentumRef.current = null;
        return;
      }
      el.scrollLeft -= velocityRef.current;
      momentumRef.current = requestAnimationFrame(step);
    };
    momentumRef.current = requestAnimationFrame(step);
  }, []);

  const checkScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const maxScroll = scrollWidth - clientWidth;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < maxScroll - 10);
    const visibleRatio =
      scrollWidth > 0 ? Math.min(1, clientWidth / scrollWidth) : 1;
    setThumbWidth(Math.max(14, visibleRatio * 100));
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, scrollLeft / maxScroll)) : 0);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return undefined;
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
      stopMomentum();
    };
  }, [checkScroll, stopMomentum]);

  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    stopMomentum();
    const scrollAmount = 270;
    scrollRef.current.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  const handleMouseDown = (event) => {
    if (!scrollRef.current) return;
    stopMomentum();
    isDraggingRef.current = true;
    setIsGrabbing(true);
    startXRef.current = event.pageX - scrollRef.current.offsetLeft;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
    velocityRef.current = 0;
    lastXRef.current = event.pageX;
    lastTimeRef.current = performance.now();
  };

  const handleMouseMove = (event) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    event.preventDefault();
    const now = performance.now();
    const dt = now - lastTimeRef.current;
    if (dt > 0) {
      const instantVelocity = (event.pageX - lastXRef.current) / dt;
      velocityRef.current =
        velocityRef.current * 0.7 + instantVelocity * 16 * 0.3;
    }
    lastXRef.current = event.pageX;
    lastTimeRef.current = now;

    const x = event.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.3;
    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsGrabbing(false);
    if (Math.abs(velocityRef.current) > 0.5) {
      startMomentum();
    }
  };

  return (
    <div className="pt-2">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <img
            src="/Himatifa.webp"
            alt="Logo HIMATIFA"
            className="h-5 w-5 object-contain shrink-0"
          />
          <h4 className="font-sans text-sm sm:text-base font-bold text-white">
            Kepanitiaan Kampus HIMATIFA
          </h4>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            aria-label="Acara sebelumnya"
            className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all ${
              canScrollLeft
                ? 'hover:border-[#FFC480]/70 hover:text-[#FFC480] cursor-pointer'
                : 'opacity-35 cursor-not-allowed'
            }`}
          >
            <svg aria-hidden="true" className="h-3.5 w-3.5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            aria-label="Acara berikutnya"
            className={`inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white transition-all ${
              canScrollRight
                ? 'hover:border-[#FFC480]/70 hover:text-[#FFC480] cursor-pointer'
                : 'opacity-35 cursor-not-allowed'
            }`}
          >
            <svg aria-hidden="true" className="h-3.5 w-3.5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        onWheel={stopMomentum}
        onTouchStart={stopMomentum}
        className={`flex gap-3 overflow-x-auto py-1.5 select-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {HIMATIFA_EVENTS.map((evt) => (
          <div
            key={evt.name}
            data-magnetic
            className="min-w-[235px] sm:min-w-[250px] max-w-[250px] shrink-0 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-3.5 flex flex-col justify-between transition-colors hover:border-[#FFC480]/50"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <img
                  src="/Himatifa.webp"
                  alt="HIMATIFA"
                  className="h-6 w-6 object-contain pointer-events-none select-none"
                />
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 font-sans text-[11px] font-medium text-[#F5EFEA]">
                  {evt.year}
                </span>
              </div>

              <h5 className="font-sans text-sm font-bold text-white line-clamp-1 mb-1">
                {evt.name}
              </h5>
              <p className="font-sans text-xs font-medium text-[#F5EFEA] text-justify leading-snug">
                {evt.role}
              </p>
              <span className="mt-0.5 block font-sans text-[11px] font-semibold text-[#FFECD0]">
                {evt.org}
              </span>
            </div>

            <div className="mt-3 pt-2 border-t border-white/10 flex items-center justify-between gap-2">
              <span className="rounded bg-white/[0.06] border border-white/10 px-2 py-0.5 font-sans text-[10px] font-medium text-[#D8CFC8]">
                {evt.tag}
              </span>
              <span className="font-sans text-[10px] font-medium text-[#FFECD0]">
                Tim PDD
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Progress bar scroll horizontal */}
      <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#E87535] to-[#FFECD0] shadow-[0_0_10px_rgba(235,118,36,0.55)] transition-[margin-left] duration-150 ease-out"
          style={{
            width: `${thumbWidth}%`,
            marginLeft: `${scrollProgress * (100 - thumbWidth)}%`,
          }}
        />
      </div>
    </div>
  );
}
