// [FRONTEND CHANGE START: Tailwind ScrollToTop Component]
'use client';

import React, { useState, useEffect } from 'react';

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 200) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-10 right-10 w-12 h-12 rounded-full bg-brand-pink text-white flex items-center justify-center shadow-[0_4px_14px_rgba(250,97,134,0.4)] hover:bg-[#f74570] hover:-translate-y-1 hover:scale-105 hover:shadow-[0_6px_20px_rgba(250,97,134,0.5)] transition-all duration-300 z-50 cursor-pointer ${
        isVisible ? 'opacity-100 translate-y-0 visible' : 'opacity-0 translate-y-4 invisible pointer-events-none'
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 stroke-[2.5] stroke-current fill-none"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <line x1="12" y1="19" x2="12" y2="5"></line>
        <polyline points="5 12 12 5 19 12"></polyline>
      </svg>
    </button>
  );
};

export default ScrollToTop;
// [FRONTEND CHANGE END: Tailwind ScrollToTop Component]
