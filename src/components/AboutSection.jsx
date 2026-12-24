'use client';

import { useEffect, useRef, useState } from 'react';
import TiltPhotoCard from './TiltPhotoCard';
import CampusEventsSlider from './CampusEventsSlider';

const educationItems = [
  {
    period: '2025 - Sekarang',
    institution: 'UPN "Veteran" Jawa Timur',
    program: 'Program Studi Teknik Informatika jenjang Sarjana Ilmu Komputer.',
    logo: '/upn.webp',
  },
  {
    period: '2021 - 2024',
    institution: 'SMKS Ketintang Surabaya',
    program: 'Kompetensi Keahlian Multimedia di Sekolah Menengah Kejuruan.',
    logo: '/ketintang.webp',
  },
];

const experienceItems = [
  {
    period: 'Jan - Mar 2023',
    company: 'Imperial Digital Printing',
    role: 'Tim Produksi',
    detail: 'Magang pada divisi produksi digital printing dan penyelesaian media cetak.',
    logo: '/imp.webp',
  },
  {
    period: 'Jul - Sep 2023',
    company: 'Love Suroboyo',
    role: 'Tim Konten & Desain Grafis',
    detail: 'Magang pembuatan konten visual media sosial dan materi kreatif kota.',
    logo: '/love.webp',
  },
  {
    period: '2024 - 2025',
    company: 'Markbro Marketing Agency',
    role: 'Tim Desain Grafis',
    detail: 'Merancang materi desain grafis untuk kebutuhan kampanye digital agensi.',
    logo: '/mb.webp',
  },
  {
    period: '2021 - 2022',
    company: 'OSIS SMKS Ketintang Surabaya',
    role: 'Staf Dokumentasi & Publikasi',
    detail: 'Mengelola dokumentasi kegiatan sekolah dan publikasi media OSIS.',
    logo: '/osis.webp',
  },
];

const toolsList = [
  { name: 'Figma', logo: '/skills/figma.svg' },
  { name: 'Photoshop', logo: '/skills/photoshop.svg' },
  { name: 'Canva', logo: '/skills/canva.svg' },
  { name: 'HTML', logo: '/skills/html5.svg' },
  { name: 'CSS', logo: '/skills/css3.svg' },
  { name: 'JavaScript', logo: '/skills/javascript.svg' },
  { name: 'Tailwind CSS', logo: '/skills/tailwind.svg' },
  { name: 'ReactJS', logo: '/skills/react.svg' },
  { name: 'Next.js', logo: '/skills/nextjs.svg' },
  { name: 'GitHub', logo: '/skills/github.svg' },
];

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    hoverClass:
      'hover:bg-[#D9342A] hover:border-[#FCA5A5]/50 hover:text-white hover:shadow-[0_0_24px_rgba(217,52,42,0.55),0_8px_20px_rgba(0,0,0,0.45)]',
    path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    hoverClass:
      'hover:bg-[#2663EB] hover:border-[#93C5FD]/50 hover:text-white hover:shadow-[0_0_24px_rgba(38,99,235,0.55),0_8px_20px_rgba(0,0,0,0.45)]',
    path: 'M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z',
  },
  {
    name: 'Behance',
    href: 'https://behance.net',
    hoverClass:
      'hover:bg-[#EAA449] hover:border-[#FFE0B2]/50 hover:text-[#111111] hover:shadow-[0_0_24px_rgba(234,164,73,0.55),0_8px_20px_rgba(0,0,0,0.45)]',
    path: 'M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-4.726 3-3.668 0-5.856-2.617-5.856-6.002 0-3.327 2.133-5.998 5.706-5.998 3.518 0 5.488 2.502 5.488 5.898 0 .504-.055 1.053-.082 1.252h-8.083c.099 1.838 1.435 2.871 3.011 2.871 1.446 0 2.193-.687 2.542-1.021h2zm-7.973-3.529h5.105c-.097-1.408-.949-2.316-2.42-2.316-1.503 0-2.493.896-2.685 2.316zm-9.753 5.529h-6v-14h6.059c2.404 0 4.154 1.053 4.154 3.447 0 1.272-.659 2.298-1.745 2.868 1.458.544 2.224 1.764 2.224 3.321 0 2.666-2.024 4.364-4.692 4.364zm-3.856-8.235h3.315c1.191 0 1.94-.582 1.94-1.637 0-1.045-.758-1.594-1.94-1.594h-3.315v3.231zm0 5.765h3.58c1.332 0 2.148-.682 2.148-1.849 0-1.189-.838-1.879-2.148-1.879h-3.58v3.728z',
  },
];

const skillKeywords = [
  { name: 'Desain Grafis', bold: true },
  { name: 'Branding', bold: false },
  { name: 'UI/UX Design', bold: true },
  { name: 'Web Development', bold: false },
  { name: 'Responsive Layout', bold: false },
  { name: 'Tailwind CSS', bold: false },
  { name: 'React & Next.js', bold: true },
  { name: 'Dokumentasi & Publikasi', bold: false },
];

const glassCardClass =
  'rounded-2xl border border-white/20 bg-gradient-to-b from-white/[0.10] via-white/[0.04] to-[#0B0605]/50 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.20)]';

function GlassSplitBorderBox({ title, className = '', bodyClassName = '', children }) {
  return (
    <div
      className={`relative flex flex-col rounded-2xl bg-gradient-to-b from-white/[0.10] via-white/[0.04] to-[#0B0605]/55 backdrop-blur-xl shadow-[0_16px_44px_rgba(0,0,0,0.45)] ${className}`}
    >
      {/* Garis border atas terputus tepat di belakang tulisan title */}
      <div className="flex shrink-0 items-center">
        <div className="h-4 w-5 rounded-tl-2xl border-t border-l border-white/20" />
        <h3 className="-mt-3 px-2.5 font-sans text-sm sm:text-base font-bold text-white">
          {title}
        </h3>
        <div className="h-4 flex-1 rounded-tr-2xl border-t border-r border-white/20" />
      </div>
      <div
        className={`flex-1 rounded-b-2xl border-x border-b border-white/20 px-5 sm:px-6 pb-5 pt-2 ${bodyClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

const BIO_PARAGRAPHS = [
  {
    text: 'Saya seorang web developer dan UI/UX designer yang berbasis di Surabaya, berfokus pada perancangan aplikasi web yang modern, responsif, dan berkinerja tinggi.',
    className:
      'font-sans text-sm sm:text-[15px] leading-relaxed text-[#F5EFEA]',
  },
  {
    text: 'Dengan memadukan estetika visual dan arsitektur kode yang rapi, saya mengutamakan pengalaman pengguna yang intuitif, cepat, dan fungsional di setiap proyek yang saya bangun.',
    className:
      'font-sans text-sm sm:text-[15px] leading-relaxed text-[#D8CFC8]',
  },
];

const BIO_WORDS = BIO_PARAGRAPHS.map((paragraph) =>
  paragraph.text.split(' ')
);

function useInView(threshold = 0.15, rootMargin = '0px 0px -10% 0px') {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin]);

  return [ref, inView];
}

function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${className} transition-all duration-700 ease-out will-change-transform ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
      }`}
    >
      {children}
    </Tag>
  );
}

function RevealWords({
  as: Tag = 'h2',
  words,
  className = '',
  delay = 0,
  stagger = 70,
  ...rest
}) {
  const [ref, inView] = useInView(0.2, '0px 0px -8% 0px');
  return (
    <Tag ref={ref} className={className} {...rest}>
      {words.map((word, index) => {
        const item = typeof word === 'string' ? { text: word } : word;
        return (
          <span key={`${item.text}-${index}`}>
            <span className="inline-block overflow-hidden pb-1 align-bottom">
              <span
                className={`inline-block transition-transform duration-700 ease-out will-change-transform ${
                  inView ? 'translate-y-0' : 'translate-y-[110%]'
                } ${item.className || ''}`}
                style={{ transitionDelay: `${delay + index * stagger}ms` }}
              >
                {item.text}
              </span>
            </span>
            {index < words.length - 1 ? ' ' : ''}
          </span>
        );
      })}
    </Tag>
  );
}

function SkillList({ items }) {
  const [ref, inView] = useInView();
  return (
    <ul
      ref={ref}
      className="flex w-full flex-wrap items-center gap-x-2 gap-y-1.5 py-1 font-sans text-xs sm:text-[13px] leading-relaxed text-[#D8CFC8]"
    >
      {items.map((skill, index) => (
        <li
          key={skill.name}
          style={{ transitionDelay: `${index * 60}ms` }}
          className={`inline-flex items-center gap-2 transition-all duration-700 ease-out will-change-transform ${
            inView ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
          }`}
        >
          <span
            className={`relative inline-block ${
              skill.bold
                ? 'font-bold text-white'
                : 'font-normal text-[#D8CFC8]'
            }`}
          >
            {skill.name}
            {skill.bold && (
              <span
                aria-hidden="true"
                style={{ transitionDelay: `${index * 60 + 180}ms` }}
                className={`pointer-events-none absolute -bottom-0.5 left-0 h-[1.5px] w-full origin-left rounded-full bg-gradient-to-r from-[#FFECD0] to-transparent transition-transform duration-700 ease-out ${
                  inView ? 'scale-x-100' : 'scale-x-0'
                }`}
              />
            )}
          </span>
          {index < items.length - 1 && (
            <span aria-hidden="true" className="text-white/35">
              |
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function AboutSection() {
  const [hoveredTool, setHoveredTool] = useState(null);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative w-full px-5 sm:px-10 md:px-16 pt-12 pb-16 sm:pt-16 sm:pb-20"
    >
      {/* Aksen gradien oranye estetik di belakang area kiri bawah (Tools & Keahlian) dan kanan bawah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
      >
        <div
          className="absolute -left-[8%] bottom-[6%] h-[58%] w-[62%]"
          style={{
            background:
              'radial-gradient(75% 75% at 35% 55%, rgba(235, 118, 36, 0.34) 0%, rgba(168, 66, 22, 0.18) 45%, rgba(4, 2, 2, 0) 80%)',
            filter: 'blur(34px)',
          }}
        />
        <div
          className="absolute -right-[10%] bottom-[2%] h-[46%] w-[52%]"
          style={{
            background:
              'radial-gradient(70% 70% at 65% 60%, rgba(255, 174, 66, 0.20) 0%, rgba(188, 78, 22, 0.10) 48%, rgba(4, 2, 2, 0) 82%)',
            filter: 'blur(32px)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Layout 2 kolom dengan tinggi seimbang (lg:items-stretch) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8 lg:items-stretch">
          {/* Kolom Kiri: Foto + Tools (logo diperbesar) + Keahlian (rapi & mengisi sisa tinggi kolom) */}
          <div className="lg:col-span-4 flex flex-col gap-7">
            <div className="flex flex-col lg:flex-1 lg:min-h-0">
              <TiltPhotoCard
                src="/rakha.jpeg"
                alt="Foto Rakha Rendra"
                className="shrink-0"
              />

              {/* Deskripsi singkat yang menarik perhatian */}
              <p className="mt-7 font-sans text-xs sm:text-[13px] leading-relaxed text-[#D8CFC8]">
                Mengubah ide menjadi karya visual dan pengalaman web yang{' '}
                <span className="font-semibold text-[#FFECD0]">
                  estetis, fungsional, dan berkesan
                </span>{' '}
                di setiap detail.
              </p>

              {/* Aksi: Download CV & Sosial Media */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <a
                  href="/cv.pdf"
                  download="CV_Rakha_Rendra.pdf"
                  className="group inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#93C5FD]/45 bg-[#2663EB] px-4 py-2 font-sans text-xs font-semibold text-white shadow-[0_0_24px_rgba(38,99,235,0.50),0_8px_20px_rgba(0,0,0,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4FD7] hover:shadow-[0_0_30px_rgba(38,99,235,0.72),0_10px_24px_rgba(0,0,0,0.5)]"
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-3.5 w-3.5 stroke-current stroke-[2]"
                  >
                    <path
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Download CV</span>
                </a>

                <div className="flex items-center gap-2">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      title={social.name}
                      className={`inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-[#F5EFEA] backdrop-blur-md transition-all duration-300 ease-out hover:scale-110 ${social.hoverClass}`}
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                      >
                        <path d={social.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <GlassSplitBorderBox title="Tools" bodyClassName="flex items-center">
              <div className="grid w-full grid-cols-5 gap-x-1.5 gap-y-5 sm:gap-x-3 lg:gap-x-1.5 xl:gap-x-3 place-items-center py-2">
                {toolsList.map((tool) => {
                  const isActive = hoveredTool === tool.name;
                  const isDimmed = hoveredTool && !isActive;
                  return (
                    <div
                      key={tool.name}
                      title={tool.name}
                      onMouseEnter={() => setHoveredTool(tool.name)}
                      onMouseLeave={() => setHoveredTool(null)}
                      className={`flex items-center justify-center p-0.5 transition-all duration-300 ease-out ${
                        isActive
                          ? '-translate-y-0.5 scale-125'
                          : isDimmed
                            ? 'scale-90 opacity-35'
                            : 'scale-100 opacity-90'
                      }`}
                    >
                      <img
                        src={tool.logo}
                        alt={tool.name}
                        className={`h-7 w-7 sm:h-8 sm:w-8 object-contain transition-[filter] duration-300 ${
                          isActive
                            ? 'drop-shadow-[0_0_12px_rgba(255,196,128,0.75)]'
                            : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]'
                        }`}
                      />
                    </div>
                  );
                })}
              </div>
            </GlassSplitBorderBox>

            <GlassSplitBorderBox title="Skill" bodyClassName="flex items-start">
              <SkillList items={skillKeywords} />
            </GlassSplitBorderBox>
          </div>

          {/* Kolom Kanan: Card Glassmorph Bio, Pendidikan, Pengalaman, OSIS, & HIMATIFA */}
          <div className={`lg:col-span-8 flex flex-col justify-between p-6 sm:p-8 space-y-7 ${glassCardClass}`}>
            {/* Bio */}
            <div className="space-y-3.5">
              <RevealWords
                as="h2"
                id="about-heading"
                className="font-sans text-3xl sm:text-4xl font-bold tracking-tight text-white"
                words={[
                  'Hai!',
                  'Saya',
                  {
                    text: 'Rakha',
                    className: 'font-serif italic font-medium text-[#FFECD0]',
                  },
                  {
                    text: 'Rendra',
                    className: 'font-serif italic font-medium text-[#FFECD0]',
                  },
                ]}
              />
              <RevealWords
                as="p"
                className={BIO_PARAGRAPHS[0].className}
                words={BIO_WORDS[0]}
                stagger={32}
              />
              <RevealWords
                as="p"
                className={BIO_PARAGRAPHS[1].className}
                words={BIO_WORDS[1]}
                stagger={32}
                delay={BIO_WORDS[0].length * 32}
              />
            </div>

            {/* Pendidikan dengan jarak antar baris lebih lega */}
            <div className="space-y-4">
              <RevealWords
                as="h3"
                className="font-sans text-lg sm:text-xl font-bold tracking-tight text-white"
                words={['Pendidikan']}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {educationItems.map((edu, index) => (
                  <Reveal
                    key={edu.institution}
                    delay={index * 80}
                    className="flex items-start gap-4"
                  >
                    <img
                      src={edu.logo}
                      alt={edu.institution}
                      className="mt-1 h-8 w-8 shrink-0 object-contain"
                    />
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <span className="block font-sans text-xs font-medium text-[#FFECD0]">
                        {edu.period}
                      </span>
                      <p className="font-sans text-sm font-bold leading-snug text-white">
                        {edu.institution}
                      </p>
                      <p className="font-sans text-xs leading-relaxed text-[#D8CFC8]">
                        {edu.program}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Pengalaman & Organisasi OSIS dengan jarak antar baris seragam */}
            <div className="space-y-4">
              <RevealWords
                as="h3"
                className="font-sans text-lg sm:text-xl font-bold tracking-tight text-white"
                words={['Pengalaman', '&', 'Organisasi']}
              />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {experienceItems.map((exp, index) => (
                  <Reveal
                    key={exp.company}
                    delay={index * 80}
                    className="flex items-start gap-4"
                  >
                    <img
                      src={exp.logo}
                      alt={exp.company}
                      className="mt-1 h-8 w-8 shrink-0 object-contain"
                    />
                    <div className="min-w-0 flex-1 space-y-2.5">
                      <span className="block font-sans text-xs font-medium text-[#FFECD0]">
                        {exp.period}
                      </span>
                      <p className="font-sans text-sm font-bold leading-snug text-white">
                        {exp.company}
                      </p>
                      <p className="font-sans text-[11px] font-semibold uppercase tracking-wide text-[#F5EFEA]">
                        {exp.role}
                      </p>
                      <p className="font-sans text-xs leading-relaxed text-[#D8CFC8]">
                        {exp.detail}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            {/* Slider Kepanitiaan HIMATIFA */}
            <CampusEventsSlider />
          </div>
        </div>

        {/* Baris Kontak Bawah */}
        <div className={`mt-8 grid grid-cols-1 gap-4 px-6 py-4 sm:grid-cols-2 lg:grid-cols-4 ${glassCardClass}`}>
          <a
            href="mailto:contact@rakharendra.com"
            className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#F5EFEA] transition-colors hover:text-[#FFECD0]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#FFECD0]">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 stroke-current stroke-[1.8]">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="truncate">contact@rakharendra.com</span>
          </a>

          <a
            href="tel:+6281234567890"
            className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#F5EFEA] transition-colors hover:text-[#FFECD0]"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#FFECD0]">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 stroke-current stroke-[1.8]">
                <path
                  d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>+62 812-3456-7890</span>
          </a>

          <div className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#F5EFEA]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#FFECD0]">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 stroke-current stroke-[1.8]">
                <path
                  d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            <span>Surabaya, Indonesia</span>
          </div>

          <div className="inline-flex min-h-[44px] items-center gap-3 text-sm text-[#F5EFEA]">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center text-[#FFECD0]">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-4 w-4 stroke-current stroke-[1.8]">
                <path
                  d="M22 10v6M2 10l10-5 10 5-10 5z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path d="M6 12v5c3 3 9 3 12 0v-5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="truncate">UPN &quot;Veteran&quot; Jawa Timur</span>
          </div>
        </div>
      </div>
    </section>
  );
}
