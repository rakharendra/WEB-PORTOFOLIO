'use client';

const navItems = [
  { id: 'home', href: '#home', label: 'BERANDA' },
  { id: 'about', href: '#about', label: 'TENTANG' },
  { id: 'services', href: '#services', label: 'LAYANAN' },
  { id: 'portfolio', href: '#portfolio', label: 'PORTOFOLIO' },
  { id: 'contact', href: '#contact', label: 'KONTAK' },
];

export default function Navbar({ activeSection, onSelectSection }) {
  const handleClick = (event, id) => {
    event.preventDefault();
    if (onSelectSection) {
      onSelectSection(id);
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="fixed top-4 sm:top-5 left-1/2 z-40 max-w-[calc(100vw-1rem)] -translate-x-1/2">
      <nav
        aria-label="Navigasi utama"
        className="relative flex items-center rounded-full border border-white/25 bg-gradient-to-b from-white/[0.14] via-white/[0.06] to-black/30 px-2 sm:px-3.5 py-0.5 backdrop-blur-xl backdrop-saturate-150 shadow-[0_14px_38px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.30),inset_0_-1px_1px_rgba(255,255,255,0.08)]"
      >
        <ul className="flex items-center gap-0.5 sm:gap-1.5 overflow-x-auto">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id} className="shrink-0">
                <a
                  href={item.href}
                  onClick={(event) => handleClick(event, item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative inline-flex min-h-[44px] items-center justify-center overflow-hidden rounded-full px-2 sm:px-3.5 text-[10px] sm:text-xs font-medium tracking-[0.05em] transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'text-[#E5DFDA] hover:text-white'
                  }`}
                >
                  {isActive && (
                    <>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-0.5 left-1/2 h-[2.5px] w-6 sm:w-7 -translate-x-1/2 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.95)]"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.28)_0%,transparent_75%)]"
                      />
                    </>
                  )}
                  <span className="relative z-10">{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
