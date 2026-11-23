// [FRONTEND CHANGE START: GSAP + ScrollTrigger Word-by-Word Title Scroll Reveal with Ambient Shadow]
'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function ScrollRevealTitle({
  text,
  as: Tag = 'h2',
  className = '',
  stagger = 0.045,
  highlightWords = [],
  highlightClass = 'text-brand-pink',
}) {
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const words = containerRef.current?.querySelectorAll('.scroll-word-inner');
    if (!words || words.length === 0) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        words,
        {
          y: '115%',
          opacity: 0,
          filter: 'blur(8px)',
        },
        {
          y: '0%',
          opacity: 1,
          filter: 'blur(0px)',
          duration: 0.75,
          ease: 'power3.out',
          stagger: stagger,
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text, stagger]);

  const wordsList = text.split(/\s+/).filter(Boolean);

  return (
    <Tag ref={containerRef} className={`${className} overflow-hidden`}>
      {wordsList.map((word, i) => {
        const cleanWord = word.toLowerCase().replace(/[^a-z0-9]/gi, '');
        const isHighlight = highlightWords.some(
          (hw) => cleanWord === hw.toLowerCase()
        );

        return (
          <span
            key={`${word}-${i}`}
            className="inline-block overflow-hidden align-top mr-[0.28em] py-0.5"
          >
            <span
              className={`inline-block scroll-word-inner will-change-transform ${
                isHighlight ? highlightClass : ''
              }`}
            >
              {word}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
// [FRONTEND CHANGE END: GSAP + ScrollTrigger Word-by-Word Title Scroll Reveal with Ambient Shadow]