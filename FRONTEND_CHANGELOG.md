# FRONTEND CHANGELOG

## Milestone 1: Inisialisasi Proyek & Implementasi Hero Section Sesuai Desain

### Tanggal: 18 November 2026

---

### File Baru yang Dibuat:
1. `package.json` & `vite.config.js`:
   - Konfigurasi bundler Vite + React 18.
2. `index.html`:
   - Template dasar HTML dengan viewport dan root element.
3. `src/main.jsx`:
   - Entry point React rendering.
4. `src/styles/global.css`:
   - Pengaturan variabel warna CSS:
     - Primary Pink: `#FA6186`
     - Primary Yellow: `#FFDD39`
     - Primary Blue: `#119EF6`
     - Background Halus / Ramah Mata: `#F8F9FA`
     - Teks Elegan / Nyaman: `#1E2022`
     - Secondary / Muted: `#68717A`
     - Border: `#E9ECEF`
   - Reset CSS dan smooth scrolling.
5. `src/components/Navbar.jsx` & `src/styles/Navbar.css`:
   - Navbar berposisi `fixed` di bagian atas (`top: 0`, `z-index: 1000`) dengan efek glassmorphism/backdrop blur.
   - Logo Genreach, navigasi menu (Home, About Us, Services, Portfolio, Contact), dan tombol CTA "Let's Talk!".
6. `src/components/Hero.jsx` & `src/styles/Hero.css`:
   - Bagian hero sesuai layout referensi gambar:
     - Header "Transforming Ideas Into Exceptional Digital Experiences" dengan styling 2 warna (Pink & Blue).
     - Subtitle, deskripsi, dan tombol CTA "Free Consultant".
     - Statistik ringkas: Project Completed, Our Clients, Experience.
     - Area visual interaktif beranimasi di sisi kanan: Canvas kaca (glassmorphism) dengan floating color blobs (`#FA6186`, `#FFDD39`, `#119EF6`), artwork geometris, dan dua glass cards beranimasi lembut melayang (*floating animation*).
7. `src/components/ScrollToTop.jsx` & `src/styles/ScrollToTop.css`:
   - Tombol pintasan lingkaran ber-icon panah di tengah.
   - Posisi `fixed` di pojok kanan bawah.
   - Logika listener scroll (`window.scrollY > 200`) untuk otomatis muncul hanya saat halaman digulir ke bawah.
   - Transisi halus dan trigger `window.scrollTo({ top: 0, behavior: 'smooth' })`.
8. `src/App.jsx`:
   - Komponen utama mengintegrasikan Navbar, Hero, placeholder scroll section, dan ScrollToTop button.

---

## Revisi Milestone 1: Penyempurnaan Visual, Animasi Counter, Proporsi Tombol & Tipografi Fredoka/Roboto

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `index.html`:
   - Penambahan import Google Fonts (`Fredoka` bobot 400, 500, 600, 700 & `Roboto` bobot 300, 400, 500, 700).
2. `src/styles/global.css`:
   - Definisi CSS variables `--font-highlight` (`Fredoka`) dan `--font-body` (`Roboto`).
   - Default global font diatur ke `--font-body`.
3. `src/styles/Navbar.css`:
   - Penerapan `Fredoka` pada branding logo navbar.
   - Penyesuaian tombol `.navbar-cta` ("Let's Talk!"): melebarkan tombol (`padding: 0.6rem 2.4rem`, `min-width: 135px`) dan merapikan ukuran teks ke `0.875rem` agar proporsional dan tidak kebesaran.
4. `src/components/Hero.jsx`:
   - Implementasi sub-komponen `AnimatedCounter` berbasis `requestAnimationFrame` dengan kurva *ease-out cubic*.
   - Animasi hitung angka dinamis dari 0 ke target (`120+`, `85+`, `5+`) saat halaman dimuat.
5. `src/styles/Hero.css`:
   - Penerapan `Fredoka` pada headline `.hero-title`, angka statistik `.stat-number`, dan judul card `.card-info h4`.
   - Penerapan `Roboto` pada deskripsi dan label statistik.
   - Perbesaran visual animasi kanan: `.visual-canvas` diperbesar dari `450px` menjadi `580px ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¾Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¾ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¾ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¾Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â¦ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬ÃƒÂ¢Ã¢â‚¬Å¾Ã‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã¢â‚¬Â¦Ãƒâ€šÃ‚Â¡ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â 560px`, blob diperbesar hingga `290px`, dan artwork vektor dinaikkan menjadi `175px`.
   - Penyesuaian tombol `.hero-btn` ("Free Consultant"): diperlebar (`padding: 0.72rem 2.6rem`, `min-width: 195px`) dengan teks proporsional `0.92rem`.

---

## Milestone 2: Migrasi Arsitektur Penuh ke Next.js (App Router) & Tailwind CSS

### Tanggal: 18 November 2026

### Tujuan:
Mengganti stack Vite dan modular CSS murni menjadi **Next.js Fullstack (App Router)** dan **Tailwind CSS**, menyatukan frontend modern dan kemampuan backend API Routes ke dalam satu arsitektur tanpa memerlukan framework terpisah seperti Laravel.

### File Baru:
1. `next.config.js`: Konfigurasi Next.js runtime.
2. `postcss.config.js`: Konfigurasi PostCSS untuk memproses Tailwind CSS.
3. `tailwind.config.js`:
   - Konfigurasi tema warna (`brand-pink`, `brand-yellow`, `brand-blue`, `surface-bg`, `text-main`, `text-muted`, `border-subtle`).
   - Konfigurasi font family (`highlight: Fredoka`, `body: Roboto`).
   - Konfigurasi keyframes & animations kustom (`float-blobs`, `floating-1`, `floating-2`, `pulse-light`).
4. `src/app/layout.jsx`: Root Layout Next.js membungkus seluruh aplikasi dengan metadata dan stylesheet.
5. `src/app/page.jsx`: Halaman utama (*home page*) App Router yang me-render Navbar, Hero, dan ScrollToTop.
6. `src/app/globals.css`: Direktif Tailwind `@tailwind base; components; utilities;`, import Google Fonts, dan style dasar body/html.

### File yang Dikonversi ke Tailwind:
1. `src/components/Navbar.jsx`: 100% Tailwind utility classes untuk navbar fixed, logo, menu links, dan tombol CTA.
2. `src/components/Hero.jsx`: 100% Tailwind utility classes untuk headline dwi-warna, deskripsi, CTA Free Consultant, stats dengan animasi counter, dan visual canvas beranimasi.
3. `src/components/ScrollToTop.jsx`: 100% Tailwind utility classes untuk tombol lingkaran fixed scroll-to-top.

### Pembersihan File Legacy:
Menghapus file Vite yang tidak lagi relevan (`vite.config.js`, `index.html`, `src/main.jsx`, `src/App.jsx`, dan folder `src/styles/`).

---

## Revisi Milestone 2: Ambient Background Blur, Artwork Transparan & Roboto Bold Counter

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - **Hapus Animasi Kanan Berbingkai Kotak**: Menghilangkan wrapper kartu box kaca (`visual-canvas`) bersudut tumpul di sisi kanan.
   - **Background Gradient & Blur**: Menambahkan lapisan ambient dekoratif di level background hero (`absolute inset-0`) menggunakan blob gradasi warna brand (`brand-pink`, `brand-yellow`, `brand-blue`) dengan `blur-[90px]` - `blur-[105px]` dan animasi mengambang lembut (`animate-float-blobs`).
   - **Ilustrasi Animasi Transparan**: Menggantikan kolom kanan dengan komposisi artwork vektor grafis digital terbuka (tanpa kartu background/border), dilengkapi floating badges ("Modern UI/UX", "Rapid Growth", dan "Available for Projects" live ping badge).
   - **Tipografi Counter**: Mengubah font angka statistik (`AnimatedCounter`) menjadi `font-body font-bold` (Roboto Bold).

---

## Revisi Milestone 3: Full-Screen Layout & Mode Gelap (Dark Mode) Menyeluruh

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `tailwind.config.js`:
   - Penyesuaian token warna tema gelap elegan: `surface-bg: #0B0F17` (deep dark slate), `surface-card: #131B2A`, `text-main: #F8FAFC` (soft off-white), `text-muted: #94A3B8`, `border-subtle: rgba(255, 255, 255, 0.1)`.
2. `src/app/globals.css`:
   - Pengaturan global `color-scheme: dark;` dan styling body dark mode default.
3. `src/components/Navbar.jsx`:
   - Mengubah layout menjadi **Full Screen Edge-to-Edge** (`px-6 sm:px-12 md:px-16 lg:px-20 xl:px-28 w-full`).
   - Menerapkan dark glassmorphism (`bg-[#0B0F17]/80 backdrop-blur-md border-b border-white/10 shadow-black/20`).
4. `src/components/Hero.jsx`:
   - Menghapus pembatas `max-w-7xl` menjadi full-width responsif (`w-full px-6 sm:px-12 md:px-16 lg:px-20 xl:px-28`) untuk mengisi seluruh ruang layar tanpa margin kosong berlebih di kanan-kiri.
   - Memperkuat ambient glow pendaran warna brand di latar belakang gelap (`blur-[120px]` - `blur-[140px]`).
   - Menyesuaikan floating badges ke dark glassmorphism (`bg-surface-card/90 border border-white/10 text-white shadow-2xl`).
5. `src/app/page.jsx`:
   - Mengubah seluruh container section menjadi full width dan menyesuaikan kontras teks dark mode.

---

## Revisi Milestone 4: Teks Judul Solid Pink & Biru dan Background Animated Mesh Gradient

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - Mengembalikan styling teks judul menjadi warna solid murni:
     - *"Transforming Ideas"* menggunakan warna solid Pink (`text-brand-pink`).
     - *"Into Exceptional"* dan *"Digital Experiences."* menggunakan warna solid Biru (`text-brand-blue`).
     - Menghilangkan efek gradient clip-text pada font sesuai instruksi pengguna.
   - Mengaktifkan lapisan **Animated Aurora Mesh Gradient** di latar belakang hero section (`animate-aurora-spin`, `animate-ambient-shift`, dan `animate-float-blobs`) yang memadukan Pink (`#FA6186`), Kuning (`#FFDD39`), dan Biru (`#119EF6`) di atas kanvas gelap `#0B0F17`.

---

## Revisi Milestone 5: Gradient Seluruh Background Halaman & Integrasi Logo Resmi Genreach

### Tanggal: 18 November 2026

### File Baru:
1. `public/logo.png`: Salinan logo resmi GENREACH! (kucing hitam dengan pita pink).
2. `public/logo-darkmode.png`: Varian logo resmi dengan kontras tinggi untuk mode gelap (elemen kucing dan teks putih bersih dengan pita pink asli dipertahankan).

### File yang Diperbarui:
1. `src/components/Navbar.jsx`:
   - Mengganti logo teks dan emoji kucing dengan gambar logo resmi (`/logo-darkmode.png`) dengan tinggi proporsional dan responsif.
2. `src/app/page.jsx`:
   - Memasang lapisan **Global Animated Gradient Mesh Background** berposisi `fixed inset-0 -z-50` yang menyelimuti seluruh background halaman (Hero hingga section bawah) dengan perpaduan warna Pink (`#FA6186`), Kuning (`#FFDD39`), dan Biru (`#119EF6`).
3. `src/components/Hero.jsx`:
   - Menghapus lapisan background lokal redundan agar menyatu mulus dengan background gradient global.

---

## Revisi Milestone 6: Pencahayaan Radial Gradient Kiri Atas & Kanan Bawah

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/app/page.jsx`:
   - Menambahkan lapisan **Radial Gradient Kiri Atas (Top-Left Aura)**: Memancarkan pendaran warna Pink (`#FA6186`) dan Biru (`#119EF6`) dari sudut kiri atas dengan filter `blur-[60px]`.
   - Menambahkan lapisan **Radial Gradient Kanan Bawah (Bottom-Right Aura)**: Memancarkan pendaran warna Biru (`#119EF6`) dan Kuning (`#FFDD39`) dari sudut kanan bawah dengan filter `blur-[65px]`.
   - Menghasilkan pencahayaan diagonal yang tajam, dramatis, dan menyatu harmonis dengan dark mode `#0B0F17`.

---

## Revisi Milestone 7: Transformasi Menyeluruh Mengikuti Referensi Editorial Sinematik

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Navbar.jsx`:
   - Mengubah navbar menjadi transparan, lapang, dan minimalis sesuai referensi.
   - Logo Genreach resmi di kiri, link navigasi minimalis di kanan, diakhiri aksi `Collaborate |ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Â ÃƒÂ¢Ã¢â€šÂ¬Ã¢â€žÂ¢ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™ÃƒÂ¢Ã¢â€šÂ¬Ã…Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â ÃƒÆ’Ã†â€™Ãƒâ€ Ã¢â‚¬â„¢ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¡ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¬ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€¦Ã‚Â¾ÃƒÆ’Ã¢â‚¬Å¡Ãƒâ€šÃ‚Â¢`.
2. `src/app/page.jsx`:
   - Mengimplementasikan **Cinematic Atmospheric Aurora Background**:
     - Kanvas dasar gelap pekat `#06090F`.
     - Pendaran aurora difus cyan/electric blue berdaya pendar tinggi di tengah-bawah (`filter blur-[100px]`).
     - Aksen pendaran hangat coral-pink & amber di area atas (`filter blur-[120px]`).
     - Lapisan vignetting radial gelap di sekeliling sudut layar untuk memberikan kedalaman sinematik.
3. `src/components/Hero.jsx`:
   - Mengubah layout menjadi **Bottom-Anchored Composition**:
     - Membuka ruang tengah agar megah dan imersif.
     - **Sudut Kiri Bawah**: Headline besar bergaya editorial *"Where Creativity and Space Innovation Align"* dengan deskripsi misi 2 baris.
     - **Sudut Kanan Bawah**: Dual split rectangular button group (*Mission & Statement* tombol dark glass berdampingan langsung dengan *Meet Our Solutions* tombol putih solid kontras tinggi).

---

## Revisi Milestone 8: Implementasi Efek Aurora Borealis Hidup & Multi-Layer Fluid Animation

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `tailwind.config.js`:
   - Mendaftarkan keyframes animasi fluida multi-sumbu:
     - `auroraCurtain1`: Translasi, rotasi, dan penskalaan pita aurora utama.
     - `auroraCurtain2`: Pergerakan pita kedua yang berpapasan secara menyilang (*cross-flow*).
     - `auroraWave`: Dinamika gelombang naik-turun dan fluktuasi blur.
     - `auroraFringe`: Pendaran halus tirai violet atmosferik atas.
   - Penambahan warna aura alami: `aurora-cyan: #00F5D4`, `aurora-teal: #06B6D4`, `aurora-emerald: #10B981`.
2. `src/app/page.jsx`:
   - Membangun sistem **Multi-Layer Animated Aurora Borealis**:
     - *Layer 1*: Tirai violet & magenta di atmosfer atas (`blur-[100px]`).
     - *Layer 2*: Pita utama aurora beriak lembut warna Electric Cyan, Teal, dan Emerald (`blur-[85px]`).
     - *Layer 3*: Pita sekunder Electric Blue & Jade Wave beriak berlawanan arah (`blur-[100px]`).
     - *Layer 4*: Pendaran kedalaman atmosfer bawah (`blur-[115px]`).
     - *Layer 5*: Film grain SVG noise overlay halus (`mix-blend-overlay`) untuk memberikan serat tekstur organik alami fotografi langit malam.
     - *Layer 6*: Vignette elips sinematik.

---

## Revisi Milestone 9: Perbaikan Stacking Context & Optimalisasi Pendaran Cahaya Aurora Borealis

### Tanggal: 18 November 2026

### Masalah yang Ditemukan:
Nilai z-index negatif (`-z-50`) menyebabkan lapisan aurora berada di belakang background solid kontainer induk (`bg-[#04070D]`), sehingga pendaran cahaya tidak tampil di browser.

### Perbaikan yang Dilakukan:
1. `src/app/page.jsx`:
   - Memperbaiki arsitektur z-index: Lapisan background aurora kini ditempatkan di `z-0` di depan canvas dasar, sementara seluruh konten interaktif (`Navbar`, `Hero`, tombol, teks) ditempatkan rapi di lapisan atasnya (`relative z-10`).
   - Meningkatkan saturasi & kecerahan pendaran aurora: Cyan & Turquoise (`#00F5D4` / `#06B6D4` dengan opasitas 50%-60% dan mode `mix-blend-screen`), Electric Blue (`#119EF6`), serta aksen violet di atas, sehingga cahaya aurora tampil menyala dan hidup persis seperti gambar referensi.

---

## Revisi Milestone 10: Pembaruan Teks Editorial & Penggantian Shape Kanan dengan Animated Counter Stats

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - Memperbarui konten hero section sesuai arahan pengguna:
     - Subtitle: *"Welcome to Gencreach Agency"*
     - Headline dwi-warna: *"Transforming Ideas"* (Pink `#FA6186`) dan *"Into Exceptional Digital Experiences."* (Biru `#119EF6`).
     - Deskripsi misi: *"We help startups, businesses, and brands grow through strategic design, engaging experiences, and modern web development."*
   - Menghapus dua tombol persegi di sisi kanan (*Mission & Statement* dan *Meet Our Solutions*).
   - Memasang kembali komponen **Animated Counter Stats** di sisi kanan bawah:
     - **Project Completed** (Count-up dari 0 &rarr; `120+`)
     - **Our Clients** (Count-up dari 0 &rarr; `85+`)
     - **Experience** (Count-up dari 0 &rarr; `5+`)
     dengan tipografi Roboto Bold dan container glassmorphism gelap berbingkai halus (`bg-[#131B2A]/80 border border-white/10`).

---

## Revisi Milestone 11: Judul Putih Bersih, Counter Minimalis Ramping & Background Menyatu Utuh

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - Memperbarui teks headline menjadi:
     *"Where Ideas Become Digital Experiences."*
   - Mengubah warna judul menjadi **putih solid murni (`text-white`)** tanpa warna pink/biru, menghadirkan estetika editorial minimalis yang bersih dan berbobot.
   - Merombak total shape counter di sisi kanan menjadi **Ultra-Minimalist Typography Counter**: menghilangkan box kontainer kaca tebal, menggantinya dengan divider ramping transparan (`border-r border-white/20`) dan angka tajam yang menyatu anggun di sudut kanan bawah.
2. `src/app/page.jsx`:
   - Menyatukan seluruh kanvas latar belakang tanpa sekat: menghapus garis pembatas (`border-t border-white/10`) dan blok kontainer terpisah (`bg-[#04070D]/40`), sehingga pendaran aurora mengalir mulus (*seamless continuous canvas*) dari atas hingga bawah halaman.

---

## Revisi Milestone 12: Penambahan 1px Letter Spacing & Penurunan Posisi Konten Hero

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - Menerapkan spasi huruf tambahan presisi 1px (`tracking-[1px]`) pada headline dan subtitle, serta merelaksasikan jarak baris ke `leading-[1.14]` agar teks tidak mepet dan nyaman dibaca.
   - Menurunkan posisi blok konten dan counter ke arah bawah dengan meningkatkan proporsi spacer atas (`min-h-[44vh]`) dan merapatkan padding bawah (`pb-6 sm:pb-8 lg:pb-10`).

---

## Revisi Milestone 13: Penerapan Diffused Cinematic Text Shadow pada Tipografi Hero

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - Menerapkan efek bayangan difus berlapis pada teks headline:
     `[text-shadow:_0_2px_14px_rgba(0,0,0,0.9),_0_8px_32px_rgba(0,0,0,0.65)]` serta `drop-shadow-[0_4px_20px_rgba(0,0,0,0.85)]`.
   - Menambahkan drop shadow halus pada subtitle, deskripsi, dan angka counter metrik untuk memaksimalkan kontras dan keterbacaan di atas pendaran aurora.

---

## Revisi Milestone 14: Penipisan Text Shadow (Subtle Drop Shadow) & Peningkatan Animasi Aurora Dinamis (Living Aurora Borealis)

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `tailwind.config.js`:
   - Menambahkan keyframes dan utility animasi bertingkat untuk menciptakan efek cahaya tirai aurora kutub (*Living Aurora Borealis*):
     - `aurora-flow-1` (14s): Waving, skewing, dan rotasi dinamis tirai utama.
     - `aurora-flow-2` (18s): Cross-flow pita emerald dan electric blue yang bergerak berlawanan arah.
     - `aurora-drift` (22s): Pergerakan ambient glow bawah secara perlahan dan halus.
     - `aurora-breathe` (8s): Efek denyut cahaya lembut (*pulsing core*) yang mengembang dan meredup alami.
     - `aurora-fringe` (11s): Pendaran warna violet-magenta atmosfer atas.
     - `aurora-shimmer` (6s): Gelombang bias vertikal tipis untuk kesan pendaran cahaya hidup.
   - Mengoptimalkan seluruh properti animasi dengan akselerasi perangkat keras GPU (`translate3d`, `opacity`, `transform`) guna menjamin performa rendering 60 FPS yang mulus tanpa lag.

2. `src/components/Hero.jsx`:
   - Menipiskan bayangan teks judul dan seluruh tipografi dari yang semula tebal berlapis (`rgba(0,0,0,0.9)`) menjadi bayangan subtil dan elegan:
     - Headline: `drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]`
     - Subtitle & Deskripsi: `drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]`
     - Right Typography Counter: `drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]`
   - Memberikan estetika tipografi putih murni yang sangat bersih, tajam, dan tetap terbaca sempurna di atas latar belakang aurora.

3. `src/app/page.jsx`:
   - Mengintegrasikan 7 lapisan multi-layer aurora dinamis pada background fixed `z-0`:
     - Layer 1: *Atmospheric Violet & Magenta Fringe* (`animate-aurora-fringe`).
     - Layer 2: *Main Vibrant Cyan & Turquoise Curtain* (`animate-aurora-flow-1 mix-blend-screen`).
     - Layer 3: *Cross-Flow Electric Blue & Emerald Ribbon* (`animate-aurora-flow-2 mix-blend-screen`).
     - Layer 4: *Living Pulsing Core Glow* (`animate-aurora-breathe mix-blend-screen`).
     - Layer 5: *Vertical Shimmer Ray Wave* (`animate-aurora-shimmer mix-blend-screen`).
     - Layer 6: *Lower Atmospheric Ambient Blue Glow* (`animate-aurora-drift`).
     - Layer 7: *Fine Organic Film Grain Overlay* (`feTurbulence` SVG filter) untuk menghilangkan color banding dan menghadirkan tekstur sinematik alami.
---

## Revisi Milestone 15: Mikro-Shadow Ultra-Tipis & Animasi Aurora Bergerak Aktif Mengalir (Fast Dynamic Flow)

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/components/Hero.jsx`:
   - Menghilangkan sepenuhnya efek `drop-shadow` berbasis blur 8px yang menimbulkan efek lingkaran/halo hitam tebal di sekeliling teks putih.
   - Menerapkan mikro-shadow ultra-tipis dengan offset 1px murni:
     - Headline `h1`: `[text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]`
     - Subtitle & Deskripsi: `[text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]` dan `[text-shadow:_0_1px_2px_rgba(0,0,0,0.2)]`
     - Typography Counter: `[text-shadow:_0_1px_2px_rgba(0,0,0,0.25)]`
   - Menjadikan tipografi putih tampil sangat solid, tajam (*razor-crisp*), dan bersih tanpa noda bayangan tebal.

2. `src/app/globals.css`:
   - Menanamkan keyframes dan class animasi aurora dinamis langsung ke dalam stylesheet global untuk memastikan proses kompilasi instan dan sinkronisasi Hot Reload:
     - `animate-aurora-active-1` (7s): Gelombang liukan tirai cyan utama dengan pergeseran translasi hingga 14% dan rotasi 5°.
     - `animate-aurora-active-2` (9s): Pita emerald dan electric blue yang bergerak silang (*cross-flow*) berlawanan arah.
     - `animate-aurora-pulse-glow` (5.5s): Denyut pendaran aura inti (*pulsing core*) yang mengembang dinamis.
     - `animate-aurora-sweep` (8s): Sapuan bias pendaran vertikal (*ray sweep*) melintasi kanvas.
     - `animate-aurora-fringe-active` (7.5s): Fluktuasi pendaran violet-magenta atmosfer atas.

3. `src/app/page.jsx`:
   - Menghubungkan seluruh class animasi aktif baru ke dalam 7 lapisan latar belakang aurora fixed `z-0`. Pergerakan gelombang dan pendaran cahaya kini langsung terlihat mengalir aktif dalam 1-2 detik pertama pembukaan halaman.
---

## Revisi Milestone 16: Dual Opposing Flowing Aurora Curtains dengan Palet Warna Kontras

### Tanggal: 18 November 2026

### File yang Diperbarui:
1. `src/app/globals.css`:
   - Menambahkan arsitektur keyframes animasi untuk dua aliran aurora yang saling berpapasan dengan arah gerak dan kecepatan yang berlawanan (*Opposing Dual Streams*):
     - `aurora-stream-forward` (7s): Aliran maju dari kiri-bawah mengalir naik ke kanan-atas (`translateX(-16% -> +18%)`) dengan rotasi 7° dan skew -10°.
     - `aurora-stream-reverse` (8.5s): Aliran berlawanan dari kanan-atas meluncur turun ke kiri-bawah (`translateX(+18% -> -18%)`) dengan rotasi berlawanan -8° dan counter-skewing.
     - `aurora-pulse-core` (5.5s): Denyut pendaran aura inti di titik perpotongan (*intersection*).
     - `aurora-beam-sweep` (8s): Sapuan bias vertikal cahaya yang melintas lembut.

2. `src/app/page.jsx`:
   - Menyusun tata letak *Dual Opposing Aurora Curtains* dengan palet warna kontras:
     - **Stream 1 (Kiri ke Kanan)**: Dominasi palet *Neon Cyan (`#00F5D4`), Electric Teal (`#06B6D4`), dan Luminous Emerald (`#10B981`)* dengan animasi `animate-aurora-stream-cyan`.
     - **Stream 2 (Kanan ke Kiri - Arah Berlawanan)**: Dominasi palet kontras *Vivid Magenta (`#FA6186`), Sunset Violet (`#C084FC`), dan Electric Indigo (`#119EF6`)* dengan animasi `animate-aurora-stream-magenta`.
     - **Intersection Core**: Titik temu di tengah atas hero menggunakan `mix-blend-screen` dan filter `blur-[65px]` untuk menghasilkan percampuran spektrum cahaya multidimensional yang hidup dan memukau.