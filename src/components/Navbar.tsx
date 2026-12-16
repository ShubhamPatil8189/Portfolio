import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, Download, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface NavbarProps {
  onOpenCommandPalette: () => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ onOpenCommandPalette }: NavbarProps) {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-10 pt-5 pointer-events-none">
      <div className="mx-auto max-w-[1600px] flex items-center justify-between pointer-events-auto">
        {/* Brand mark */}
        <a
          href="#home"
          className="group inline-flex items-center gap-2.5 sm:gap-3 rounded-full border border-white/[0.1] bg-[#0c0e14]/85 px-3 sm:px-4 py-1.5 sm:py-2 backdrop-blur-md transition-colors hover:border-white/25"
        >
          <span className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-cyan-400 text-xs font-bold text-slate-950 font-mono">
            SP
          </span>
          <span className="text-sm sm:text-[15px] font-semibold tracking-tight text-zinc-100">
            Shubham Patil
          </span>
        </a>

        {/* Desktop floating pill nav */}
        <nav
          aria-label="Primary navigation"
          className={`hidden lg:flex items-center gap-1.5 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-300 ${
            scrolled
              ? 'border-white/[0.14] bg-[#0c0e14]/92 shadow-[0_8px_32px_rgba(0,0,0,0.45)]'
              : 'border-white/[0.1] bg-[#0c0e14]/70'
          }`}
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-zinc-400 hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-white/[0.1] border border-white/[0.12]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Open quick command menu"
            className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0c0e14]/80 px-3 py-2 font-mono text-xs text-zinc-400 backdrop-blur-md transition-colors hover:border-white/25 hover:text-zinc-200"
          >
            <Command className="h-3.5 w-3.5" />
            <span>K</span>
          </button>

          <a
            href={PROFILE.resumeUrl}
            download="Shubham_Patil_Resume.pdf"
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-indigo-400/35 bg-indigo-500/15 px-5 py-2.5 text-sm font-medium text-indigo-100 backdrop-blur-md transition-all hover:border-indigo-400/65 hover:bg-indigo-500/25"
          >
            <Download className="h-4 w-4" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.12] bg-[#0c0e14]/85 text-zinc-200 backdrop-blur-md transition-colors hover:border-white/25"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden mx-auto mt-3 max-w-[1600px] rounded-2xl border border-white/[0.1] bg-[#0c0e14]/95 p-4 backdrop-blur-xl shadow-2xl pointer-events-auto"
          >
            <div className="grid grid-cols-1 min-[360px]:grid-cols-2 gap-1.5">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={handleNavClick}
                    className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-white border border-white/[0.1]'
                        : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
            <div className="mt-3 pt-3 border-t border-white/[0.08]">
              <a
                href={PROFILE.resumeUrl}
                download="Shubham_Patil_Resume.pdf"
                onClick={handleNavClick}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-500/20 border border-indigo-400/30 px-4 py-2.5 text-sm font-medium text-indigo-100"
              >
                <Download className="h-4 w-4" />
                <span>Download Resume (PDF)</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
