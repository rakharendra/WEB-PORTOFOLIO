// [FRONTEND CHANGE START: Campus Events Committee Slider with Hold-Click Drag & UI Refinements]
'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';

const CAMPUS_EVENTS = [
  {
    name: 'Sound of Informatics',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Kaderisasi',
    year: '2025',
  },
  {
    name: 'PIBITI',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Seminar Nasional',
    year: '2026',
  },
  {
    name: 'Pekan Mahasiswa Baru',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Kaderisasi',
    year: '2026',
  },
  {
    name: 'Growth With Mentoring',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Kaderisasi',
    year: '2026',
  },
  {
    name: 'Inception',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Kompetisi Nasional',
    year: '2026',
  },
  {
    name: 'Insight',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Seminar Nasional',
    year: '2026',
  },
  {
    name: 'Pemilihan Umum Raya Informatika',
    org: 'HIMATIFA',
    role: 'Documentation & Publication Staff',
    tag: 'Pemilihan Internal',
    year: '2026',
  },
];

export default function CampusEventsSlider() {
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Drag-to-scroll refs
  const isDraggingRef = useRef(false);
  const startXRef = useRef(0);
  const scrollLeftRef = useRef(0);
  const [isGrabbing, setIsGrabbing] = useState(false);

  const checkScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
  }, []);

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
      return () => el.removeEventListener('scroll', checkScroll);
    }
  }, [checkScroll]);

  // Button navigation
  const handleScroll = (direction) => {
    if (!scrollRef.current) return;
    const scrollAmount = 290;
    scrollRef.current.scrollBy({
      left: direction === 'right' ? scrollAmount : -scrollAmount,
      behavior: 'smooth',
    });
  };

  // Hold-click mouse drag interaction
  const handleMouseDown = (e) => {
    if (!scrollRef.current) return;
    isDraggingRef.current = true;
    setIsGrabbing(true);
    startXRef.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeftRef.current = scrollRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current || !scrollRef.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startXRef.current) * 1.35;
    scrollRef.current.scrollLeft = scrollLeftRef.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDraggingRef.current = false;
    setIsGrabbing(false);
  };

  return (
    <div className="pt-4 border-t border-white/10">
      {/* Header with Title (Clean without 7 Events text) and Action Buttons */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-3.5 bg-brand-pink/70 rounded-full" />
          <span className="text-xs uppercase tracking-wider text-white/70 font-semibold font-body">
            Campus Event Committees
          </span>
        </div>

        {/* Action Buttons to Slide Right / Left */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            disabled={!canScrollLeft}
            aria-label="Previous events"
            className={`w-7 h-7 rounded-full bg-white/[0.04] border border-white/10 text-white/70 flex items-center justify-center transition-all duration-200 ${
              canScrollLeft
                ? 'hover:bg-brand-pink/20 hover:border-brand-pink/50 hover:text-white cursor-pointer active:scale-95'
                : 'opacity-30 cursor-not-allowed'
            }`}
          >
            <svg className="w-3.5 h-3.5 stroke-current fill-none stroke-[2.2]" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => handleScroll('right')}
            disabled={!canScrollRight}
            aria-label="Next events"
            className={`group inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-pink/15 border border-brand-pink/40 text-white text-xs font-semibold transition-all duration-200 shadow-[0_0_12px_rgba(250,97,134,0.25)] ${
              canScrollRight
                ? 'hover:bg-brand-pink/25 hover:border-brand-pink hover:shadow-[0_0_18px_rgba(250,97,134,0.45)] hover:scale-105 active:scale-95 cursor-pointer'
                : 'opacity-40 cursor-not-allowed'
            }`}
          >
            <span>Next</span>
            <svg
              className="w-3.5 h-3.5 stroke-current fill-none stroke-[2.5] transform group-hover:translate-x-0.5 transition-transform"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* 7 Columns Scroll Track with Hold-Click Drag Support */}
      <div
        ref={scrollRef}
        data-lenis-prevent
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`flex gap-3.5 overflow-x-auto py-2 select-none no-scrollbar [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
          isGrabbing ? 'cursor-grabbing' : 'cursor-grab'
        }`}
      >
        {CAMPUS_EVENTS.map((evt, idx) => (
          <div
            key={idx}
            className="min-w-[260px] sm:min-w-[275px] max-w-[275px] snap-start rounded-2xl bg-white/[0.03] border border-white/10 hover:border-brand-pink/50 hover:bg-white/[0.06] p-4 flex flex-col justify-between transition-all duration-300 group flex-shrink-0"
          >
            <div>
              {/* Top Header of Column Card: Himatifa Logo on Left and Year on Right (No #01-07 number) */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center p-0.5 flex-shrink-0">
                  <img src="/Himatifa.webp" alt="HIMATIFA" className="w-full h-full object-contain pointer-events-none select-none" />
                </div>
                <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider">
                  {evt.year}
                </span>
              </div>

              {/* Event Name */}
              <h5 className="font-highlight text-sm font-bold text-white group-hover:text-brand-pink transition-colors line-clamp-1 mb-1">
                {evt.name}
              </h5>

              {/* Role & Org */}
              <div className="flex flex-col space-y-0.5 mb-3">
                <span className="text-xs font-semibold text-white/90 leading-snug">
                  {evt.role}
                </span>
                <span className="text-[11px] text-brand-yellow font-medium tracking-wide">
                  {evt.org}
                </span>
              </div>
            </div>

            {/* Bottom Tag Row with medium weight for PDD Team */}
            <div className="pt-2 border-t border-white/[0.08] flex items-center justify-between">
              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[10px] font-medium text-white/60">
                {evt.tag}
              </span>
              <span className="text-[10px] font-body font-medium text-brand-pink/90">
                PDD Team
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
// [FRONTEND CHANGE END: Campus Events Committee Slider with Hold-Click Drag & UI Refinements]