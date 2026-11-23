// [FRONTEND CHANGE START: Portfolio Page with Full In-View Content Animations]
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ScrollToTop from '../components/ScrollToTop';
import Sparks from '../components/Sparks';
import ScrollRevealTitle from '../components/ScrollRevealTitle';
import MotionCard from '../components/MotionCard';
import MotionFadeUp from '../components/MotionFadeUp';
import TiltPhotoCard from '../components/TiltPhotoCard';
import CampusEventsSlider from '../components/CampusEventsSlider';

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full bg-[#04070D] text-white overflow-x-hidden selection:bg-brand-pink/30 selection:text-white">
      {/* Background Layer with Aurora, Contrast Shield, and Subtle Starlight Dots */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Layer 1: Upper Atmospheric Violet & Magenta Fringe */}
        <div className="absolute -top-28 left-[10%] w-[85vw] h-[520px] rounded-full bg-[radial-gradient(ellipse_at_top,rgba(250,97,134,0.30)_0%,rgba(168,85,247,0.18)_40%,transparent_70%)] filter blur-[95px] animate-aurora-fringe-active will-change-transform" />

        {/* STREAM 1: Cyan & Emerald Ribbon (Tuned to high-end deep glow) */}
        <div className="absolute top-[14%] left-[2%] sm:left-[10%] w-[95vw] sm:w-[75vw] h-[680px] rounded-[45%] bg-[radial-gradient(ellipse_at_center,rgba(0,245,212,0.52)_0%,rgba(6,182,212,0.40)_32%,rgba(16,185,129,0.28)_60%,transparent_75%)] filter blur-[85px] animate-aurora-stream-cyan will-change-transform mix-blend-screen" />
        <div className="absolute top-[28%] -left-[12%] w-[85vw] h-[620px] rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(16,185,129,0.40)_0%,rgba(0,245,212,0.28)_35%,rgba(6,182,212,0.18)_65%,transparent_75%)] filter blur-[95px] animate-aurora-stream-cyan will-change-transform mix-blend-screen" />

        {/* STREAM 2: Magenta & Sunset Violet Curtain (Tuned to high-end deep glow) */}
        <div className="absolute top-[16%] right-[-8%] sm:right-[5%] w-[92vw] sm:w-[72vw] h-[660px] rounded-[48%] bg-[radial-gradient(ellipse_at_center,rgba(250,97,134,0.52)_0%,rgba(192,132,252,0.40)_30%,rgba(17,158,246,0.30)_60%,transparent_75%)] filter blur-[90px] animate-aurora-stream-magenta will-change-transform mix-blend-screen" />
        <div className="absolute top-[32%] right-[-15%] w-[88vw] h-[620px] rounded-[52%] bg-[radial-gradient(ellipse_at_center,rgba(17,158,246,0.46)_0%,rgba(168,85,247,0.32)_35%,rgba(250,97,134,0.20)_65%,transparent_75%)] filter blur-[95px] animate-aurora-stream-magenta will-change-transform mix-blend-screen" />

        {/* INTERSECTION CORE */}
        <div className="absolute top-[20%] left-[24%] sm:left-[34%] w-[58vw] h-[480px] rounded-[42%] bg-[radial-gradient(ellipse_at_center,rgba(0,245,212,0.38)_0%,rgba(192,132,252,0.28)_35%,rgba(17,158,246,0.20)_65%,transparent_75%)] filter blur-[75px] animate-aurora-pulse-glow will-change-transform mix-blend-screen" />

        {/* Sweeping Ray Wave */}
        <div className="absolute top-[8%] left-[12%] w-[78vw] h-[580px] rounded-[32%] bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.20)_0%,rgba(250,97,134,0.16)_38%,transparent_65%)] filter blur-[85px] animate-aurora-sweep will-change-transform mix-blend-screen" />

        {/* UNIFIED SEAMLESS DARK CANVAS: Background hitam menyatu utuh tanpa sekat antar-seksi */}
        <div className="absolute inset-0 bg-[#04070D]/30 pointer-events-none" />
        

        {/* Static Subtle Starlight Dots */}
        <Sparks />

        {/* Grain Overlay */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.035] mix-blend-overlay">
          <filter id="aurora-noise-fixed">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="3" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#aurora-noise-fixed)" />
        </svg>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full">
        <Navbar />
        <main className="w-full">
          <Hero />

                              {/* About Me Section - Layout Refrensi (Portrait Card + Who Am I + My Approach + Personal Details & Pendidikan) */}
          <section className="py-16 sm:py-20 lg:py-24 px-6 sm:px-10 lg:px-16 xl:px-20 w-full" id="about">
            <div className="w-full max-w-7xl mx-auto">
              {/* Header Centered: DISCOVER & About Me (Animasi ScrollRevealTitle disamakan dengan What I Bring To The Table) */}
              <div className="flex flex-col items-center justify-center text-center mb-12 sm:mb-16">
                <MotionFadeUp delay={0.05} y={15}>
                  <span className="font-body text-[0.75rem] sm:text-xs font-semibold tracking-[4px] sm:tracking-[5px] text-white/50 uppercase block mb-2">
                    DISCOVER
                  </span>
                </MotionFadeUp>

                <ScrollRevealTitle
                  as="h2"
                  text="About Me"
                  className="font-highlight text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight"
                />
              </div>

                              {/* Main Grid: Left Portrait Photo Card & Right Content (Sejajar Rapi Bawah & Atas) */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
                  
                  {/* LEFT COLUMN: 3D Tilt & Parallax Photo Card with Diagonal Glass Light Sweep */}
                  <div className="lg:col-span-4 xl:col-span-4 w-full flex justify-center lg:justify-start">
                    <MotionFadeUp delay={0.15} y={25} className="w-full max-w-[320px]">
                      <TiltPhotoCard
                        src="/rakha-monokrom.png"
                        alt="Rakha Rendra Portrait"
                      />
                    </MotionFadeUp>
                  </div>

                  {/* RIGHT COLUMN: Who Am I (1 Paragraf Utuh) & Personal Details */}
                  <div className="lg:col-span-8 xl:col-span-8 flex flex-col space-y-6 lg:space-y-7">
                    
                    {/* Who Am I Section (1 Paragraf Deskripsi Utuh) */}
                    <MotionFadeUp delay={0.18} y={20} className="space-y-3 pb-6 border-b border-white/10">
                      <h3 className="font-highlight text-xl sm:text-2xl font-bold text-white tracking-wide">
                        Who Am I
                      </h3>
                      <p className="font-body text-white/80 text-sm sm:text-base leading-relaxed">
                        I am a web developer and UI/UX designer based in Surabaya, focused on crafting modern, responsive, and high-performance web applications. Combining visual aesthetics with clean code architecture, I prioritize intuitive, fast, and functional user experiences in every project I build.
                      </p>
                    </MotionFadeUp>

                    {/* Bottom Row: | Personal Details (Sejajar dengan dasar foto kiri) */}
                    <MotionFadeUp delay={0.24} y={20} className="space-y-4">
                      {/* Header with Vertical Bar: | Personal Details */}
                      <div className="flex items-center gap-3">
                        <span className="w-1 h-5 sm:h-6 bg-brand-yellow rounded-full shadow-[0_0_8px_#FFDD39]" />
                        <h3 className="font-highlight text-xl sm:text-2xl font-bold text-white tracking-wide">
                          Personal Details
                        </h3>
                      </div>

                      {/* Personal Details Information Grid (No box shape, 2 columns, clean typography) */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 pt-1">
                        <div className="flex flex-col">
                          <span className="text-xs uppercase tracking-wider text-white/40 font-body mb-0.5">Name</span>
                          <span className="text-sm sm:text-base font-semibold text-white/95">Rakha Rendra</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs uppercase tracking-wider text-white/40 font-body mb-0.5">Phone</span>
                          <span className="text-sm sm:text-base font-semibold text-white/95">+62 812-3456-7890</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs uppercase tracking-wider text-white/40 font-body mb-0.5">Place</span>
                          <span className="text-sm sm:text-base font-semibold text-white/95">Surabaya, Indonesia</span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-xs uppercase tracking-wider text-white/40 font-body mb-0.5">Email</span>
                          <a href="mailto:contact@rakharendra.com" className="text-sm sm:text-base font-semibold text-brand-blue hover:text-brand-blue/80 hover:underline truncate" title="contact@rakharendra.com">
                            contact@rakharendra.com
                          </a>
                        </div>
                        <div className="flex flex-col col-span-1 sm:col-span-2 pt-2 border-t border-white/10">
                          <span className="text-xs uppercase tracking-wider text-white/40 font-body mb-0.5">Education</span>
                          <span className="text-sm sm:text-base font-semibold text-white/95 leading-snug">
                            Universitas Pembangunan Nasional &quot;Veteran&quot; Jawa Timur
                          </span>
                        </div>
                      </div>
                    </MotionFadeUp>

                  </div>
              </div>

                            {/* Education, Organisasi & Experience Section (Sesuai Revisi User & Referensi) */}
              <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-white/10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
                  
                  {/* LEFT COLUMN: Education & Organisasi (Organisasi di bawah Education) */}
                  <div className="flex flex-col space-y-12 sm:space-y-14">
                    
                    {/* 1. Education Section (Urutan dibalik: SMK -> Universitas) */}
                    <MotionFadeUp delay={0.15} y={20}>
                      <div className="flex items-center gap-3 mb-6 sm:mb-7">
                        <span className="w-1.5 h-6 bg-brand-yellow rounded-full shadow-[0_0_8px_#FFDD39]" />
                        <h3 className="font-highlight text-xl sm:text-2xl font-bold text-white tracking-wide">
                          Education
                        </h3>
                      </div>

                      {/* Education Timeline Items */}
                      <div className="relative">
                        {/* Item 1: SMK (Node 1) */}
                        <div className="relative pl-8 sm:pl-9 pb-8 group">
                          {/* Continuous Vertical Line */}
                          <div className="absolute left-3.5 top-3.5 bottom-0 w-[1px] bg-white/15" />

                          {/* Node Circle */}
                          <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold shadow-[0_0_14px_rgba(255,255,255,0.7)] z-10 flex-shrink-0">
                            1
                          </div>

                          {/* Content */}
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 p-1">
                                  <img src="/ketintang.webp" alt="SMKS Ketintang Surabaya" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-xs sm:text-sm text-white/95 leading-tight">
                                  SMKS Ketintang Surabaya
                                </span>
                              </div>
                              <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider whitespace-nowrap">
                                2021 - 2024
                              </span>
                            </div>

                            <h4 className="font-highlight text-sm sm:text-base font-bold text-white tracking-wide pt-0.5">
                              Multimedia
                            </h4>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <span className="text-xs text-white/50 font-body">Vocational High School</span>
                              <span className="text-white/20 text-xs">&bull;</span>
                              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/60">
                                Multimedia
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Item 2: Universitas (Node 2) */}
                        <div className="relative pl-8 sm:pl-9 group">
                          {/* Node Circle */}
                          <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-[#04070D] border border-white/20 text-white/60 group-hover:border-white/40 group-hover:text-white flex items-center justify-center text-xs font-semibold z-10 flex-shrink-0 transition-colors">
                            2
                          </div>

                          {/* Content */}
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 p-1">
                                  <img src="/upn.webp" alt="Universitas Pembangunan Nasional 'Veteran' Jawa Timur" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-xs sm:text-sm text-white/95 leading-tight">
                                  Universitas Pembangunan Nasional &quot;Veteran&quot; Jawa Timur
                                </span>
                              </div>
                              <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider whitespace-nowrap">
                                2025 - Present
                              </span>
                            </div>

                            <h4 className="font-highlight text-sm sm:text-base font-bold text-white tracking-wide pt-0.5">
                              Informatics Engineering
                            </h4>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <span className="text-xs text-white/50 font-body">Faculty of Computer Science</span>
                              <span className="text-white/20 text-xs">&bull;</span>
                              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/60">
                                Undergraduate
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </MotionFadeUp>

                    {/* 2. Organization & Campus Events Section */}
                    <MotionFadeUp delay={0.22} y={20}>
                      <div className="flex items-center justify-between mb-6 sm:mb-7">
                        <div className="flex items-center gap-3">
                          <span className="w-1.5 h-6 bg-brand-pink rounded-full shadow-[0_0_8px_#FA6186]" />
                          <h3 className="font-highlight text-xl sm:text-2xl font-bold text-white tracking-wide">
                            Organization &amp; Committees
                          </h3>
                        </div>
                        <span className="text-xs font-body text-white/40 tracking-wider hidden sm:inline-block">
                          8 Activities
                        </span>
                      </div>

                      {/* Organization Timeline Items (High School OSIS) */}
                      <div className="relative mb-6">
                        <div className="relative pl-8 sm:pl-9 group">
                          {/* Node Circle */}
                          <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold shadow-[0_0_14px_rgba(255,255,255,0.7)] z-10 flex-shrink-0">
                            1
                          </div>

                          {/* Content */}
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 p-1">
                                  <img src="/osis.webp" alt="OSIS SMK Ketintang Surabaya" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-xs sm:text-sm text-white/95 leading-tight">
                                  SMK Ketintang Surabaya
                                </span>
                              </div>
                              <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider whitespace-nowrap">
                                2021 - 2022
                              </span>
                            </div>

                            <h4 className="font-highlight text-sm sm:text-base font-bold text-white tracking-wide pt-0.5">
                              Documentation &amp; Publication Staff
                            </h4>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <span className="text-xs text-white/50 font-body">Student Council (OSIS)</span>
                              <span className="text-white/20 text-xs">&bull;</span>
                              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/60">
                                Media &amp; Documentation
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <CampusEventsSlider />
                    </MotionFadeUp>

                  </div>

                  {/* RIGHT COLUMN: Experience (Urutan: imp -> love -> mb) */}
                  <div className="flex flex-col">
                    <MotionFadeUp delay={0.2} y={20}>
                      <div className="flex items-center gap-3 mb-6 sm:mb-7">
                        <span className="w-1.5 h-6 bg-brand-blue rounded-full shadow-[0_0_8px_#119EF6]" />
                        <h3 className="font-highlight text-xl sm:text-2xl font-bold text-white tracking-wide">
                          Experience
                        </h3>
                      </div>

                      {/* Experience Timeline Items */}
                      <div className="relative">
                        {/* Item 1: imp (Imperial Digital Printing) */}
                        <div className="relative pl-8 sm:pl-9 pb-8 group">
                          {/* Continuous Vertical Line */}
                          <div className="absolute left-3.5 top-3.5 bottom-0 w-[1px] bg-white/15" />

                          {/* Node Circle */}
                          <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-white text-black flex items-center justify-center text-xs font-bold shadow-[0_0_14px_rgba(255,255,255,0.7)] z-10 flex-shrink-0">
                            1
                          </div>

                          {/* Content */}
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 p-1">
                                  <img src="/imp.webp" alt="Imperial Digital Printing" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-xs sm:text-sm text-white/95 leading-tight">
                                  Imperial Digital Printing
                                </span>
                              </div>
                              <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider whitespace-nowrap">
                                Jan - Mar 2023
                              </span>
                            </div>

                            <h4 className="font-highlight text-sm sm:text-base font-bold text-white tracking-wide pt-0.5">
                              Production Team
                            </h4>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <span className="text-xs text-white/50 font-body">Digital Printing</span>
                              <span className="text-white/20 text-xs">&bull;</span>
                              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/70">
                                Intern
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Item 2: love (Love Suroboyo) */}
                        <div className="relative pl-8 sm:pl-9 pb-8 group">
                          {/* Continuous Vertical Line */}
                          <div className="absolute left-3.5 top-3.5 bottom-0 w-[1px] bg-white/15" />

                          {/* Node Circle */}
                          <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-[#04070D] border border-white/20 text-white/60 group-hover:border-white/40 group-hover:text-white flex items-center justify-center text-xs font-semibold z-10 flex-shrink-0 transition-colors">
                            2
                          </div>

                          {/* Content */}
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 p-1">
                                  <img src="/love.webp" alt="Love Suroboyo" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-xs sm:text-sm text-white/95 leading-tight">
                                  Love Suroboyo
                                </span>
                              </div>
                              <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider whitespace-nowrap">
                                Jul - Sep 2023
                              </span>
                            </div>

                            <h4 className="font-highlight text-sm sm:text-base font-bold text-white tracking-wide pt-0.5">
                              Content &amp; Graphic Design Team
                            </h4>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <span className="text-xs text-white/50 font-body">Media &amp; Creative</span>
                              <span className="text-white/20 text-xs">&bull;</span>
                              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/70">
                                Intern
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Item 3: mb (Markbro Marketing Agency) */}
                        <div className="relative pl-8 sm:pl-9 group">
                          {/* Node Circle */}
                          <div className="absolute left-0 top-0.5 w-7 h-7 rounded-full bg-[#04070D] border border-white/20 text-white/60 group-hover:border-white/40 group-hover:text-white flex items-center justify-center text-xs font-semibold z-10 flex-shrink-0 transition-colors">
                            3
                          </div>

                          {/* Content */}
                          <div className="flex flex-col space-y-1.5">
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 rounded-lg overflow-hidden bg-white/[0.06] border border-white/10 flex items-center justify-center flex-shrink-0 p-1">
                                  <img src="/mb.webp" alt="Markbro Marketing Agency" className="w-full h-full object-contain" />
                                </div>
                                <span className="font-semibold text-xs sm:text-sm text-white/95 leading-tight">
                                  Markbro Marketing Agency
                                </span>
                              </div>
                              <span className="text-[11px] font-body px-2.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 text-white/60 tracking-wider whitespace-nowrap">
                                2024 - 2025
                              </span>
                            </div>

                            <h4 className="font-highlight text-sm sm:text-base font-bold text-white tracking-wide pt-0.5">
                              Graphic Design Team
                            </h4>

                            <div className="flex flex-wrap items-center gap-2 pt-0.5">
                              <span className="text-xs text-white/50 font-body">Marketing Agency</span>
                              <span className="text-white/20 text-xs">&bull;</span>
                              <span className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/10 text-[11px] font-medium text-white/70">
                                Graphic Design
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </MotionFadeUp>
                  </div>

                </div>
              </div>

              {/* Skills Section - Unified Single Grid of Tech Cards (Sesuai Referensi) */}
              <div className="mt-16 sm:mt-20 pt-12 sm:pt-16 border-t border-white/10 w-full" id="skills">
                {/* Header: Skills (Left Aligned Sejajar dengan Education & Organisasi) */}
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <span className="w-1.5 h-6 bg-brand-yellow rounded-full shadow-[0_0_8px_#FFDD39]" />
                  <h3 className="font-highlight text-xl sm:text-2xl font-bold text-white tracking-wide">
                    Skills &amp; Expertise
                  </h3>
                </div>

                {/* Unified Tech Stack Grid - Ramping & Staggered Entrance Per Shape (5x2 on Desktop) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-3.5 w-full">
                  {[
                    {
                      name: 'HTML',
                      logo: '/skills/html5.svg',
                      type: 'dev',
                    },
                    {
                      name: 'CSS',
                      logo: '/skills/css3.svg',
                      type: 'dev',
                    },
                    {
                      name: 'JavaScript',
                      logo: '/skills/javascript.svg',
                      type: 'dev',
                    },
                    {
                      name: 'Tailwind CSS',
                      logo: '/skills/tailwind.svg',
                      type: 'dev',
                    },
                    {
                      name: 'ReactJS',
                      logo: '/skills/react.svg',
                      type: 'dev',
                    },
                    {
                      name: 'Next.js',
                      logo: '/skills/nextjs.svg',
                      type: 'dev',
                    },
                    {
                      name: 'GitHub',
                      logo: '/skills/github.svg',
                      type: 'dev',
                    },
                    {
                      name: 'Figma',
                      logo: '/skills/figma.svg',
                      type: 'design',
                    },
                    {
                      name: 'Photoshop',
                      logo: '/skills/photoshop.svg',
                      type: 'design',
                    },
                    {
                      name: 'Canva',
                      logo: '/skills/canva.svg',
                      type: 'design',
                    },
                  ].map((tool, idx) => {
                    const isPink = tool.type === 'design';
                    return (
                      <MotionFadeUp
                        key={tool.name}
                        delay={0.04 * idx}
                        duration={0.45}
                        y={20}
                        className="w-full"
                      >
                        <div
                          className={`group relative overflow-hidden rounded-2xl bg-[#090F1D]/80 border border-white/10 ${
                            isPink
                              ? 'hover:border-brand-pink/60 hover:shadow-[-4px_-4px_22px_rgba(250,97,134,0.35),6px_6px_20px_rgba(0,0,0,0.5)]'
                              : 'hover:border-brand-blue/60 hover:shadow-[-4px_-4px_22px_rgba(17,158,246,0.40),6px_6px_20px_rgba(0,0,0,0.5)]'
                          } p-3 sm:py-3.5 sm:px-3 flex flex-col items-center justify-center text-center transition-all duration-300 hover:scale-105 cursor-default select-none h-[96px] sm:h-[104px] w-full`}
                        >
                          {/* Top-Left to Bottom-Right Ambient Color Glow */}
                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${
                              isPink
                                ? 'from-brand-pink/30 via-brand-pink/5 to-transparent'
                                : 'from-brand-blue/35 via-brand-blue/8 to-transparent'
                            } opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl`}
                          />

                          {/* Top-Left to Bottom-Right Diagonal Light Sheen Sweep */}
                          <div className="absolute -inset-[100%] bg-gradient-to-br from-transparent via-white/15 to-transparent -translate-x-full -translate-y-full group-hover:translate-x-full group-hover:translate-y-full transition-transform duration-700 ease-out pointer-events-none" />

                          {/* Tool Logo */}
                          <div className="w-9 h-9 sm:w-10 sm:h-10 mb-2 flex items-center justify-center flex-shrink-0 relative z-10 transition-transform duration-300 group-hover:scale-110">
                            <img
                              src={tool.logo}
                              alt={tool.name}
                              className="w-full h-full object-contain pointer-events-none select-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.4)]"
                            />
                          </div>

                          {/* Tool Name */}
                          <span
                            className={`font-highlight text-xs sm:text-[13px] font-semibold text-white/90 ${
                              isPink ? 'group-hover:text-brand-pink' : 'group-hover:text-brand-blue'
                            } transition-colors relative z-10 truncate max-w-full px-1`}
                          >
                            {tool.name}
                          </span>
                        </div>
                      </MotionFadeUp>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Services Section with GSAP Word-by-Word Title & Motion Cards */}
          <section className="py-16 sm:py-20 lg:py-24 px-8 sm:px-14 lg:px-20 w-full min-h-[50vh]" id="services">
            <div className="w-full">
              <MotionFadeUp delay={0.05} y={15}>
                <span className="font-body text-xs sm:text-sm font-semibold tracking-[2px] text-brand-pink uppercase mb-2 block">
                  Services
                </span>
              </MotionFadeUp>

              <ScrollRevealTitle
                as="h2"
                text="What I Bring To The Table"
                className="font-highlight text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                highlightWords={['Table']}
                highlightClass="text-brand-yellow"
              />

              <MotionFadeUp delay={0.15} y={22}>
                <p className="text-white/85 font-body text-base sm:text-lg max-w-2xl leading-relaxed mb-12">
                  Full-cycle frontend development, UI/UX design, custom web animation, and technical consultation for startups and established brands.
                </p>
              </MotionFadeUp>

              {/* Services Cards with Motion Entrance & Hover */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MotionCard delay={0.1} glowColor="rgba(250, 97, 134, 0.20)" className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-pink/15 border border-brand-pink/30 flex items-center justify-center text-brand-pink mb-4">
                    <svg className="w-6 h-6 stroke-current fill-none stroke-[2]" viewBox="0 0 24 24">
                      <polygon points="12 2 2 7 12 12 22 7 12 2" />
                      <polyline points="2 17 12 22 22 17" />
                      <polyline points="2 12 12 17 22 12" />
                    </svg>
                  </div>
                  <h3 className="font-highlight text-xl font-bold text-white mb-2">Web Application Architecture</h3>
                  <p className="font-body text-sm text-white/75 leading-relaxed mb-4">
                    Architecting scalable frontend solutions using Next.js App Router, SSR, Server Components, and optimized state stores.
                  </p>
                  <ul className="text-xs text-white/70 space-y-1.5 font-body">
                    <li>&bull; Enterprise Next.js &amp; React</li>
                    <li>&bull; Full Type Safety with TypeScript</li>
                    <li>&bull; API &amp; Headless CMS Integration</li>
                  </ul>
                </MotionCard>

                <MotionCard delay={0.2} glowColor="rgba(255, 221, 57, 0.20)" className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-brand-yellow/15 border border-brand-yellow/30 flex items-center justify-center text-brand-yellow mb-4">
                    <svg className="w-6 h-6 stroke-current fill-none stroke-[2]" viewBox="0 0 24 24">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M8 12a4 4 0 0 1 8 0" />
                    </svg>
                  </div>
                  <h3 className="font-highlight text-xl font-bold text-white mb-2">UI / UX &amp; Product Systems</h3>
                  <p className="font-body text-sm text-white/75 leading-relaxed mb-4">
                    Creating user-centered design systems, responsive wireframes, design tokens, and prototypes that convert.
                  </p>
                  <ul className="text-xs text-white/70 space-y-1.5 font-body">
                    <li>&bull; Modular Design System Kits</li>
                    <li>&bull; Interactive Figma Prototypes</li>
                    <li>&bull; WCAG Accessible Ergonomics</li>
                  </ul>
                </MotionCard>

                <MotionCard delay={0.3} glowColor="rgba(0, 245, 212, 0.20)" className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-aurora-cyan/15 border border-aurora-cyan/30 flex items-center justify-center text-aurora-cyan mb-4">
                    <svg className="w-6 h-6 stroke-current fill-none stroke-[2]" viewBox="0 0 24 24">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                  <h3 className="font-highlight text-xl font-bold text-white mb-2">Creative Motion &amp; Performance</h3>
                  <p className="font-body text-sm text-white/75 leading-relaxed mb-4">
                    Elevating brands with GSAP scroll experiences, Lenis smooth scrolling, buttery micro-interactions, and 100/100 Core Web Vitals.
                  </p>
                  <ul className="text-xs text-white/70 space-y-1.5 font-body">
                    <li>&bull; GSAP ScrollTrigger &amp; Lenis</li>
                    <li>&bull; Framer Motion Interactions</li>
                    <li>&bull; Sub-Second Asset Optimization</li>
                  </ul>
                </MotionCard>
              </div>
            </div>
          </section>

          {/* Portfolio Section with GSAP Word-by-Word Title & Motion Cards */}
          <section className="py-24 sm:py-28 px-8 sm:px-14 lg:px-20 w-full min-h-[50vh]" id="portfolio">
            <div className="w-full">
              <MotionFadeUp delay={0.05} y={15}>
                <span className="font-body text-xs sm:text-sm font-semibold tracking-[2px] text-aurora-cyan uppercase mb-2 block">
                  Portfolio
                </span>
              </MotionFadeUp>

              <ScrollRevealTitle
                as="h2"
                text="Featured Work & Case Studies"
                className="font-highlight text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                highlightWords={['Work', 'Studies']}
                highlightClass="text-aurora-cyan"
              />

              <MotionFadeUp delay={0.15} y={22}>
                <p className="text-white/85 font-body text-base sm:text-lg max-w-2xl leading-relaxed mb-12">
                  A curated selection of modern web applications, design systems, and client collaborations built with passion.
                </p>
              </MotionFadeUp>

              {/* Portfolio Project Showcase with Motion Entrance & Hover */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <MotionCard delay={0.1} glowColor="rgba(250, 97, 134, 0.22)" className="p-6 group">
                  <div className="h-44 sm:h-48 rounded-xl bg-gradient-to-br from-brand-pink/20 via-surface-card to-brand-pink/5 border border-white/10 mb-5 flex items-center justify-center overflow-hidden relative">
                    <span className="font-highlight font-bold text-white/40 text-3xl group-hover:scale-105 group-hover:text-white/70 transition-all duration-300">
                      01 / FinTech
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-pink bg-brand-pink/15 px-2.5 py-0.5 rounded-full">
                      Web App
                    </span>
                    <span className="text-xs text-white/60">Next.js 14 &bull; Tailwind</span>
                  </div>
                  <h3 className="font-highlight text-xl font-bold text-white mb-2 group-hover:text-brand-pink transition-colors">
                    Selasar Financial Platform
                  </h3>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    Interactive fintech dashboard with real-time portfolio tracking, accessible analytics, and responsive design tokens.
                  </p>
                </MotionCard>

                <MotionCard delay={0.2} glowColor="rgba(255, 221, 57, 0.22)" className="p-6 group">
                  <div className="h-44 sm:h-48 rounded-xl bg-gradient-to-br from-brand-yellow/20 via-surface-card to-brand-yellow/5 border border-white/10 mb-5 flex items-center justify-center overflow-hidden relative">
                    <span className="font-highlight font-bold text-white/40 text-3xl group-hover:scale-105 group-hover:text-white/70 transition-all duration-300">
                      02 / Design
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-brand-yellow bg-brand-yellow/15 px-2.5 py-0.5 rounded-full">
                      Design System
                    </span>
                    <span className="text-xs text-white/60">Figma &bull; React UI</span>
                  </div>
                  <h3 className="font-highlight text-xl font-bold text-white mb-2 group-hover:text-brand-yellow transition-colors">
                    Aura Component Architecture
                  </h3>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    Cross-platform component library with unified tokens, Dark/Light modes, keyboard navigation, and motion specs.
                  </p>
                </MotionCard>

                <MotionCard delay={0.3} glowColor="rgba(0, 245, 212, 0.22)" className="p-6 group">
                  <div className="h-44 sm:h-48 rounded-xl bg-gradient-to-br from-aurora-cyan/20 via-surface-card to-aurora-cyan/5 border border-white/10 mb-5 flex items-center justify-center overflow-hidden relative">
                    <span className="font-highlight font-bold text-white/40 text-3xl group-hover:scale-105 group-hover:text-white/70 transition-all duration-300">
                      03 / Creative
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-aurora-cyan bg-aurora-cyan/15 px-2.5 py-0.5 rounded-full">
                      Motion Experience
                    </span>
                    <span className="text-xs text-white/60">GSAP &bull; Lenis</span>
                  </div>
                  <h3 className="font-highlight text-xl font-bold text-white mb-2 group-hover:text-aurora-cyan transition-colors">
                    HyperCreative Agency Showcase
                  </h3>
                  <p className="font-body text-sm text-white/75 leading-relaxed">
                    Award-style immersive brand showcase featuring fluid Lenis smooth scroll, GSAP ScrollTrigger reveals, and liquid cursor.
                  </p>
                </MotionCard>
              </div>
            </div>
          </section>

          {/* Contact Section with GSAP Word-by-Word Title & Motion Cards */}
          <section className="py-24 sm:py-28 px-8 sm:px-14 lg:px-20 w-full min-h-[45vh]" id="contact">
            <div className="w-full">
              <MotionFadeUp delay={0.05} y={15}>
                <span className="font-body text-xs sm:text-sm font-semibold tracking-[2px] text-brand-yellow uppercase mb-2 block">
                  Contact
                </span>
              </MotionFadeUp>

              <ScrollRevealTitle
                as="h2"
                text="Let's Build Something Meaningful"
                className="font-highlight text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6"
                highlightWords={['Meaningful']}
                highlightClass="text-brand-pink"
              />

              <MotionFadeUp delay={0.15} y={22}>
                <p className="text-white/85 font-body text-base sm:text-lg max-w-2xl leading-relaxed mb-12">
                  Have a project in mind or want to collaborate? Feel free to reach out and let&apos;s talk about your next digital product.
                </p>
              </MotionFadeUp>

              {/* Contact Cards with Motion Entrance & Hover */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl">
                <MotionCard delay={0.1} glowColor="rgba(250, 97, 134, 0.22)" className="p-6">
                  <span className="text-xs uppercase tracking-wider text-brand-pink font-semibold block mb-2">Direct Email</span>
                  <a href="mailto:hello@rakharendra.dev" className="font-highlight text-lg font-bold text-white hover:text-brand-pink transition-colors">
                    hello@rakharendra.dev
                  </a>
                  <p className="text-xs text-white/70 mt-2">Available for freelance &amp; contracts</p>
                </MotionCard>

                <MotionCard delay={0.2} glowColor="rgba(255, 221, 57, 0.22)" className="p-6">
                  <span className="text-xs uppercase tracking-wider text-brand-yellow font-semibold block mb-2">Location &amp; Time</span>
                  <span className="font-highlight text-lg font-bold text-white block">
                    Indonesia &bull; UTC+7
                  </span>
                  <p className="text-xs text-white/70 mt-2">Remote-first collaboration worldwide</p>
                </MotionCard>

                <MotionCard delay={0.3} glowColor="rgba(0, 245, 212, 0.22)" className="p-6">
                  <span className="text-xs uppercase tracking-wider text-aurora-cyan font-semibold block mb-2">Social Profiles</span>
                  <div className="flex gap-4 mt-1 font-body text-sm">
                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-aurora-cyan transition-colors">
                      GitHub
                    </a>
                    <span className="text-white/30">&bull;</span>
                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-aurora-cyan transition-colors">
                      LinkedIn
                    </a>
                    <span className="text-white/30">&bull;</span>
                    <a href="https://figma.com" target="_blank" rel="noopener noreferrer" className="text-white/90 hover:text-aurora-cyan transition-colors">
                      Figma
                    </a>
                  </div>
                  <p className="text-xs text-white/70 mt-2">Connect and follow my design journeys</p>
                </MotionCard>
              </div>
            </div>
          </section>
        </main>
        <ScrollToTop />
      </div>
    </div>
  );
}
// [FRONTEND CHANGE END: Portfolio Page with Full In-View Content Animations]