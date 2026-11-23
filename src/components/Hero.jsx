// [FRONTEND CHANGE START: Portfolio Hero Section with Typewriter Greeting & Padding-Aligned Square Code Panel]
'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AnimatedCounter = ({ target, duration = 1800, suffix = '+' }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime = null;
    let animationFrame;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
};

const TYPEWRITER_PHRASES = [
  "Hello, I'm",
  "Welcome, I'm",
  "Hi there, I'm",
  "Nice to meet you, I'm",
];

const TypewriterGreeting = () => {
  const [index, setIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("Hello, I'm");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = TYPEWRITER_PHRASES[index];
    let timer;

    if (!isDeleting && displayedText === fullText) {
      // Pause at full phrase before backspacing
      timer = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText === '') {
      // Switch to next phrase after deletion
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
    } else {
      const speed = isDeleting ? 40 : 80;
      timer = setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? fullText.substring(0, prev.length - 1)
            : fullText.substring(0, prev.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, index]);

  return (
    <span className="inline-flex items-center">
      <span>{displayedText}</span>
      <span className="inline-block w-[2px] h-[1.15em] bg-brand-blue ml-1 animate-pulse" />
    </span>
  );
};

const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];

const portfolioContainerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.2,
    },
  },
};

const portfolioLetterVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: 'blur(10px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const Hero = () => {
  return (
    <section
      className="relative min-h-screen h-screen w-full flex flex-col justify-end pt-20 sm:pt-24 pb-6 sm:pb-8 lg:pb-10 px-6 sm:px-10 lg:px-14 xl:px-20 overflow-hidden"
      id="home"
    >
      {/* Background Typography Watermark: PORTFOLIO with Staggered Letter Entrance & Extra Transparent Gradient */}
      <div className="absolute top-16 sm:top-20 lg:top-20 inset-x-0 flex justify-center pointer-events-none select-none z-0 overflow-hidden px-4">
        <motion.div
          variants={portfolioContainerVariants}
          initial="hidden"
          animate="visible"
          className="flex items-center justify-center select-none"
        >
          {PORTFOLIO_LETTERS.map((char, index) => (
            <motion.span
              key={index}
              variants={portfolioLetterVariants}
              className="inline-block font-highlight font-bold text-[18vw] sm:text-[16vw] lg:text-[13.5vw] leading-none uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-b from-brand-blue/20 via-brand-blue/5 to-transparent select-none"
            >
              {char}
            </motion.span>
          ))}
        </motion.div>
      </div>

      {/* Main Composition: Left Column & Right Column both aligned at the bottom (lg:items-end) */}
      <div className="relative z-10 w-full flex flex-col lg:flex-row items-center lg:items-end justify-between gap-8 lg:gap-6 pb-0">
        
        {/* LEFT COLUMN: Identity, Bio & Download CV Button (Rata bawah dengan foto & stats) */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="w-full lg:w-[42%] xl:w-[40%] flex flex-col z-20 self-start lg:self-end pb-0 mb-0"
        >
          {/* Animated Typewriter Greeting: Mengetik bergantian kata-kata sapaan */}
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-highlight font-medium text-lg sm:text-xl text-brand-blue tracking-wider [word-spacing:0.22em] inline-flex items-center min-h-[28px]"
          >
            <TypewriterGreeting />
          </motion.span>

          {/* Name: RAKHA RENDRA in Fredoka font */}
          <div className="flex flex-col select-none my-2 sm:my-3">
            <h1 className="font-highlight font-bold text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl tracking-wide sm:tracking-wider text-white leading-[0.92] [word-spacing:0.24em] [text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]">
              RAKHA
            </h1>
            <h1 className="font-highlight font-bold text-5xl sm:text-6xl md:text-7xl lg:text-7xl xl:text-8xl tracking-wide sm:tracking-wider text-white leading-[0.92] mt-1 sm:mt-1.5 [word-spacing:0.24em] [text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]">
              RENDRA
            </h1>
          </div>

          {/* Role / Subtitle: Two Lines with & GRAPHIC DESIGNER */}
          <div className="flex flex-col font-highlight font-semibold text-base sm:text-lg lg:text-xl uppercase tracking-wider [word-spacing:0.18em] text-brand-blue mt-1 mb-4 sm:mb-5 leading-snug">
            <span>WEB DEVELOPER, UI/UX DESIGNER</span>
            <span className="mt-0.5">&amp; GRAPHIC DESIGNER</span>
          </div>

                      {/* Shortened Bio text: Lebih ringkas agar tombol aksi dan find me naik ke atas */}
            <p className="font-body text-sm sm:text-base text-white/85 leading-relaxed [word-spacing:0.06em] max-w-sm sm:max-w-md font-normal m-0 p-0">
              I craft clean, user-focused web experiences with smooth interactions.
            </p>

            {/* Action Buttons & Find Me Social Links */}
            <div className="pt-3 sm:pt-4 flex flex-col items-start gap-6 sm:gap-7">
              {/* Dual Action Buttons: Contact Me (Full Shape Highlight) & Download CV (Stroke) */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Contact Me (Primary CTA - Full Shape Highlight in Brand Blue) */}
                <a
                  href="#contact"
                  className="group relative inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-brand-blue hover:bg-brand-blue/90 text-white font-semibold text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-[0_4px_20px_rgba(17,158,246,0.35)] hover:shadow-[0_0_24px_rgba(17,158,246,0.6)] hover:-translate-y-0.5 active:translate-y-0 select-none cursor-pointer"
                >
                  <span>Contact Me</span>
                  <svg
                    className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </a>

                {/* Download CV (Secondary CTA - Subtle Stroke / Outline) */}
                <a
                  href="/cv.pdf"
                  download="CV_Rakha_Rendra.pdf"
                  className="group relative inline-flex items-center gap-2.5 px-5 sm:px-6 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] border border-white/20 hover:border-brand-pink/60 text-white font-medium text-xs sm:text-sm tracking-wide transition-all duration-300 shadow-[0_4px_16px_rgba(0,0,0,0.3)] hover:shadow-[0_0_20px_rgba(250,97,134,0.3)] hover:-translate-y-0.5 active:translate-y-0 select-none cursor-pointer"
                >
                  {/* Download Icon */}
                  <svg
                    className="w-4 h-4 text-white/70 group-hover:text-brand-pink transition-colors duration-200"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.2"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  <span className="font-semibold text-white/90 group-hover:text-white transition-colors duration-200">
                    Download CV
                  </span>
                </a>
              </div>

              {/* Find Me Social Links (Semua icon hover berwarna pink dengan jarak lega) */}
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono font-medium tracking-wider text-white/50 uppercase select-none mr-1">
                  Find Me:
                </span>
                
                {/* Instagram (Hover Pink) */}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-brand-pink/15 border border-white/15 hover:border-brand-pink/60 text-white/70 hover:text-brand-pink flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-[0_0_14px_rgba(250,97,134,0.4)] cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>

                {/* Behance (Hover Pink) */}
                <a
                  href="https://behance.net"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Behance"
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-brand-pink/15 border border-white/15 hover:border-brand-pink/60 text-white/70 hover:text-brand-pink flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-[0_0_14px_rgba(250,97,134,0.4)] cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.668 0-5.856-2.617-5.856-6.002 0-3.327 2.133-5.998 5.706-5.998 3.518 0 5.488 2.502 5.488 5.898 0 .504-.055 1.053-.082 1.252h-8.083c.099 1.838 1.435 2.871 3.011 2.871 1.446 0 2.193-.687 2.542-1.021l2 0zm-7.973-3.529h5.105c-.097-1.408-.949-2.316-2.42-2.316-1.503 0-2.493.896-2.685 2.316zm-9.753 5.529h-6v-14h6.059c2.404 0 4.154 1.053 4.154 3.447 0 1.272-.659 2.298-1.745 2.868 1.458.544 2.224 1.764 2.224 3.321 0 2.666-2.024 4.364-4.692 4.364zm-3.856-8.235h3.315c1.191 0 1.94-.582 1.94-1.637 0-1.045-.758-1.594-1.94-1.594h-3.315v3.231zm0 5.765h3.58c1.332 0 2.148-.682 2.148-1.849 0-1.189-.838-1.879-2.148-1.879h-3.58v3.728z"/>
                  </svg>
                </a>

                {/* LinkedIn (Hover Pink) */}
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-8 h-8 rounded-full bg-white/[0.06] hover:bg-brand-pink/15 border border-white/15 hover:border-brand-pink/60 text-white/70 hover:text-brand-pink flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-sm hover:shadow-[0_0_14px_rgba(250,97,134,0.4)] cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </a>
              </div>
            </div>
        </motion.div>

        {/* RIGHT COLUMN: Static Photo + Square Compact Code Window Aligned with Web Padding + Stats Bar Flush Bottom */}
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-full lg:w-[58%] xl:w-[60%] flex flex-col items-center lg:items-end justify-end self-end pb-0 mb-0"
        >
          {/* Photo & Orbit Group: Clean Static Group */}
          <div className="relative w-full max-w-[640px] sm:max-w-[720px] lg:max-w-[820px] xl:max-w-[920px] flex items-end justify-center lg:justify-end mr-0">
            
            {/* EXTRA LARGE STATIC 3 CONCENTRIC CIRCLES (Orbit diturunkan: top-[calc(50%+55px)]) */}
            <div className="absolute top-[calc(50%-15px)] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] sm:w-[560px] lg:w-[630px] xl:w-[690px] h-[480px] sm:h-[560px] lg:h-[630px] xl:h-[690px] pointer-events-none select-none z-0">
              <svg
                viewBox="0 0 700 700"
                className="w-full h-full"
              >
                <defs>
                  <filter id="circle-glow-dot-clean" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                                {/* Circle 1 - Inner Dashed (r = 150) */}
                <circle cx="350" cy="350" r="150" fill="none" stroke="rgba(255, 255, 255, 0.22)" strokeWidth="1.2" strokeDasharray="6 6" />

                {/* Circle 2 - Middle Solid (r = 240) with Cyan Planet Dot precisely on track (dist = 240.1) */}
                <circle cx="350" cy="350" r="240" fill="none" stroke="rgba(17, 158, 246, 0.35)" strokeWidth="1.2" />
                <circle cx="230" cy="142" r="5" fill="#00F5D4" filter="url(#circle-glow-dot-clean)" />

                {/* Circle 3 - Outer Dashed (r = 330) with Pink & Yellow Planet Dots precisely on track */}
                <circle cx="350" cy="350" r="330" fill="none" stroke="rgba(255, 255, 255, 0.20)" strokeWidth="1.2" strokeDasharray="8 6" />
                <circle cx="515" cy="64" r="4.5" fill="#FFDD39" filter="url(#circle-glow-dot-clean)" />
                <circle cx="673" cy="419" r="5" fill="#FA6186" filter="url(#circle-glow-dot-clean)" />
              </svg>
            </div>

            {/* COMPACT SQUARE CODE WINDOW (Hover: Scale & Blue Shadow Only, Strictly Behind Photo at z-[5]) */}
            <div
              className="absolute right-0 sm:right-0 lg:right-0 xl:right-0 top-[4%] sm:top-[5%] lg:top-[6%] z-[5] w-[215px] sm:w-[235px] lg:w-[250px] aspect-square backdrop-blur-2xl bg-[#060A13]/90 border border-white/15 hover:border-brand-blue/70 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_1px_rgba(255,255,255,0.12)] hover:shadow-[0_0_35px_rgba(17,158,246,0.55),0_20px_50px_rgba(0,0,0,0.8),inset_0_1px_1px_rgba(255,255,255,0.2)] hover:scale-105 p-3 sm:p-3.5 select-none pointer-events-auto cursor-pointer transform rotate-2 sm:rotate-3 transition-all duration-300 ease-out flex flex-col justify-between"
            >
              {/* macOS Window Titlebar Header */}
              <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-white/10">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] shadow-[0_0_6px_rgba(239,68,68,0.5)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308] shadow-[0_0_6px_rgba(234,179,8,0.5)]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E] shadow-[0_0_6px_rgba(34,197,94,0.5)]" />
                </div>
                <span className="text-[0.66rem] sm:text-[0.7rem] font-mono text-white/50 tracking-wider">
                  welcome.js
                </span>
                <span className="text-[0.58rem] sm:text-[0.62rem] font-mono px-1.5 py-0.5 rounded bg-brand-yellow/15 text-brand-yellow border border-brand-yellow/30 font-semibold">
                  JS
                </span>
              </div>

              {/* Code Editor Body with Line Numbers & Syntax Highlighting */}
              <div className="font-mono text-[0.65rem] sm:text-[0.72rem] leading-[1.62] flex flex-1 items-start">
                {/* Line Numbers */}
                <div className="pr-2 text-white/30 select-none text-right flex flex-col border-r border-white/10 mr-2">
                  <span>1</span>
                  <span>2</span>
                  <span>3</span>
                  <span>4</span>
                  <span>5</span>
                  <span>6</span>
                  <span>7</span>
                </div>

                {/* Code Content: Menyapa Pengunjung Website */}
                <div className="flex flex-col text-white/90 overflow-hidden">
                  <div>
                    <span className="text-white/40 italic">// Welcome!</span>
                  </div>
                  <div>
                    <span className="text-brand-pink font-semibold">const</span>{' '}
                    <span className="text-white font-medium">visitor</span>{' '}
                    <span className="text-white/60">=</span>{' '}
                    <span className="text-brand-yellow">{'{'}</span>
                  </div>
                  <div className="pl-2">
                    <span className="text-white/80">greeting:</span>{' '}
                    <span className="text-brand-blue">"Hello!"</span>,
                  </div>
                  <div className="pl-2">
                    <span className="text-white/80">explore:</span>{' '}
                    <span className="text-brand-blue">true</span>,
                  </div>
                  <div>
                    <span className="text-brand-yellow">{'}'}</span>;
                  </div>
                  <div className="mt-0.5">
                    <span className="text-brand-pink font-semibold">function</span>{' '}
                    <span className="text-brand-blue font-semibold">sayHi</span>() {'{'}
                  </div>
                  <div className="pl-2">
                    <span className="text-[#93C5FD]">console</span>.<span className="text-brand-yellow">log</span>(
                    <span className="text-brand-blue font-medium">"Welcome!"</span>);
                  </div>
                  <div>
                    {'}'};
                  </div>
                </div>
              </div>
            </div>

            {/* Static Clean Photo Image without Hover Animation */}
            <img
              src="/rakha.png"
              alt="Rakha Rendra"
              className="relative z-10 w-full h-auto max-h-[82vh] sm:max-h-[86vh] lg:max-h-[92vh] xl:max-h-[96vh] object-contain object-right-bottom select-none pointer-events-none"
              loading="eager"
            />

            {/* COMPACT GLASS STATS BAR: Sejajar bawah sama gambar (absolute bottom-0 right-0), menutupi potongan sweatshirt */}
            <div className="absolute bottom-0 right-0 z-20 w-full max-w-[500px] sm:max-w-[550px] lg:max-w-[590px] xl:max-w-[620px] backdrop-blur-2xl bg-[#04070D]/90 sm:bg-[#070C16]/88 border border-white/10 rounded-2xl py-2.5 sm:py-3 px-3 sm:px-5 shadow-[0_6px_20px_rgba(250,97,134,0.18)]">
              <div className="grid grid-cols-3 divide-x divide-white/15 items-center w-full">
                
                {/* Stat 1: 120+ / PROJECT COMPLETED */}
                <div className="flex flex-col items-center justify-center text-center px-1">
                  <span className="font-highlight text-xl sm:text-2xl font-bold text-brand-pink leading-none tracking-wider whitespace-nowrap [text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]">
                    <AnimatedCounter target={120} />
                  </span>
                  <span className="font-body text-[0.52rem] sm:text-[0.58rem] text-white/80 uppercase tracking-[1.2px] mt-1 font-medium leading-tight whitespace-nowrap">
                    Project Completed
                  </span>
                </div>

                {/* Stat 2: 85+ / HAPPY CLIENTS */}
                <div className="flex flex-col items-center justify-center text-center px-1">
                  <span className="font-highlight text-xl sm:text-2xl font-bold text-brand-pink leading-none tracking-wider whitespace-nowrap [text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]">
                    <AnimatedCounter target={85} />
                  </span>
                  <span className="font-body text-[0.52rem] sm:text-[0.58rem] text-white/80 uppercase tracking-[1.2px] mt-1 font-medium leading-tight whitespace-nowrap">
                    Happy Clients
                  </span>
                </div>

                {/* Stat 3: 5+ / YEARS EXPERIENCE */}
                <div className="flex flex-col items-center justify-center text-center px-1">
                  <span className="font-highlight text-xl sm:text-2xl font-bold text-brand-pink leading-none tracking-wider whitespace-nowrap [text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]">
                    <AnimatedCounter target={5} />
                  </span>
                  <span className="font-body text-[0.52rem] sm:text-[0.58rem] text-white/80 uppercase tracking-[1.2px] mt-1 font-medium leading-tight whitespace-nowrap">
                    Years Experience
                  </span>
                </div>

              </div>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
// [FRONTEND CHANGE END: Portfolio Hero Section with Typewriter Greeting & Padding-Aligned Square Code Panel]