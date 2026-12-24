'use client';

const sections = [
  { id: 'home', label: 'Beranda' },
  { id: 'about', label: 'Tentang' },
  { id: 'services', label: 'Layanan' },
  { id: 'portfolio', label: 'Portofolio' },
  { id: 'contact', label: 'Kontak' },
];

export default function SideProgress({ activeSection, onSelectSection }) {
  const handleClick = (event, id) => {
    event.preventDefault();
    if (onSelectSection) onSelectSection(id);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Indikator bagian halaman"
      className="fixed right-2.5 sm:right-4 top-1/2 z-40 -translate-y-1/2"
    >
      <ul className="flex flex-col items-center gap-2.5 px-1.5 py-3">
        {sections.map((section) => {
          const isActive = activeSection === section.id;
          return (
            <li key={section.id} className="flex items-center justify-center">
              <a
                href={`#${section.id}`}
                onClick={(event) => handleClick(event, section.id)}
                aria-label={section.label}
                aria-current={isActive ? 'true' : undefined}
                title={section.label}
                className="group flex items-center justify-center py-0.5"
              >
                <span
                  className={`block rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? 'h-7 w-2 bg-[#C9A96A] shadow-[0_0_12px_rgba(201,169,106,0.75)]'
                      : 'h-2 w-2 bg-white/35 group-hover:scale-110 group-hover:bg-white/65'
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
