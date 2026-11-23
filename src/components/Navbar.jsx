// [FRONTEND CHANGE START: Floating Island Navbar with Underline Active Indicator & Hover Text Zoom]
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    // Circle-first horizontal expansion trigger
    const expandTimer = setTimeout(() => {
      setIsExpanded(true);
    }, 220);

    let ticking = false;

    const updateScrollState = () => {
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 20);

      // Section tracking for active indicator
      const sections = ['home', 'about', 'services', 'portfolio', 'contact'];
      const scrollPosition = scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScrollState);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScrollState();

    return () => {
      clearTimeout(expandTimer);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Services', href: '#services', id: 'services' },
    { label: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setActiveSection(targetId);

    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const navbarHeight = 85;
      const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;
      window.scrollTo({
        top: Math.max(0, targetPos),
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-4 sm:top-5 inset-x-0 z-50 flex items-center justify-center px-4 pointer-events-none">
      {/* Floating Island Navbar Capsule with Center Circle-to-Pill Expansion */}
      <motion.nav
        initial={{ width: 48, opacity: 0 }}
        animate={{ width: isExpanded ? 'auto' : 48, opacity: 1 }}
        transition={{
          duration: 0.85,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={`relative pointer-events-auto backdrop-blur-2xl rounded-full flex items-center justify-center transition-[background-color,border-color,box-shadow] duration-300 ${
          isScrolled
            ? 'bg-[#04070D]/90 border border-white/15 shadow-[0_12px_40px_rgba(0,0,0,0.65),inset_0_1px_1px_rgba(255,255,255,0.14)]'
            : 'bg-[#04070D]/80 border border-white/10 shadow-[0_10px_35px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.08)]'
        }`}
      >
        {/* Center Glowing Dot during initial circle state */}
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={{ opacity: isExpanded ? 0 : 1, scale: isExpanded ? 0.4 : 1 }}
          transition={{ duration: 0.3 }}
          className={`absolute inset-0 flex items-center justify-center pointer-events-none ${
            isExpanded ? 'hidden' : 'flex'
          }`}
        >
          <span className="w-2.5 h-2.5 rounded-full bg-white shadow-[0_0_10px_#FFFFFF]" />
        </motion.div>

        {/* Navbar Content: Fades in as circle expands horizontally left and right */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.45, delay: 0.28 }}
          className="relative z-10 px-2 sm:px-3 py-1.5 sm:py-2 flex items-center gap-1.5 sm:gap-2.5 whitespace-nowrap overflow-hidden"
        >
          {/* Navigation Menu with Underline Active State & Hover Zoom Text */}
          <ul className="flex items-center gap-1 sm:gap-1.5 list-none m-0 p-0">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="relative">
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className="relative px-3 sm:px-4 pt-1.5 pb-2.5 flex flex-col items-center select-none group"
                  >
                    {/* Nav Text with hover scale-up (membesar dikit saat di-hover) */}
                    <span
                      className={`font-body text-xs sm:text-[0.85rem] tracking-wide inline-block transition-all duration-200 transform group-hover:scale-110 origin-center ${
                        isActive
                          ? 'text-white font-semibold'
                          : 'text-white/70 group-hover:text-white'
                      }`}
                    >
                      {item.label}
                    </span>

                    {/* Active Underline Highlight with Distance (Jarak antara teks dan garis) */}
                    {isActive && (
                      <motion.span
                        layoutId="activeNavUnderline"
                        className="absolute bottom-0.5 left-2.5 right-2.5 h-[2px] bg-white rounded-full shadow-[0_0_8px_rgba(255,255,255,0.85)]"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>


        </motion.div>
      </motion.nav>
    </header>
  );
};

export default Navbar;
// [FRONTEND CHANGE END: Floating Island Navbar with Underline Active Indicator & Hover Text Zoom]