import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { COMPANY_INFO } from '../data/newgenData';

interface NavbarProps {
  onOpenQuote: () => void;
}

const NAV_LINKS = [
  { id: 'top', label: 'Home', href: '#top' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'facilities', label: 'Facilities', href: '#facilities' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'products', label: 'Products', href: '#products' },
];

export function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const headerOffset = 66;
  const targetTop = target.getBoundingClientRect().top + window.scrollY - headerOffset;
  window.scrollTo({
    top: Math.max(0, targetTop),
    behavior: 'smooth',
  });
}

export function Navbar({ onOpenQuote }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('top');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const manualScrollLockUntil = useRef<number>(0);

  // Subtle top-of-viewport scroll progress indicator
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const syncActiveSection = () => {
      setScrolled(window.scrollY > 16);

      // Avoid flicker while smooth-scrolling from a direct navbar click
      if (Date.now() < manualScrollLockUntil.current) return;

      if (window.scrollY < 100) {
        setActiveSection('top');
        return;
      }

      // Measure actual vertical positions of every nav section in DOM order
      const measured = NAV_LINKS.map((link) => {
        const el = document.getElementById(link.id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return {
          id: link.id,
          absTop: rect.top + window.scrollY,
          rectTop: rect.top,
          rectBottom: rect.bottom,
        };
      })
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .sort((a, b) => a.absTop - b.absTop);

      // If user is near bottom of page, pick the last tracked nav section
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80;
      if (nearBottom && measured.length > 0) {
        setActiveSection(measured[measured.length - 1].id);
        return;
      }

      // Pick the deepest section whose top has passed the 160px trigger line
      const triggerY = window.scrollY + 160;
      let current = measured[0]?.id ?? 'top';
      for (const sec of measured) {
        if (sec.absTop <= triggerY) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    syncActiveSection();
    window.addEventListener('scroll', syncActiveSection, { passive: true });
    window.addEventListener('resize', syncActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', syncActiveSection);
      window.removeEventListener('resize', syncActiveSection);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    manualScrollLockUntil.current = Date.now() + 650;
    setActiveSection(id);
    if (mobileOpen) {
      setMobileOpen(false);
      window.setTimeout(() => scrollToSection(id), 80);
    } else {
      scrollToSection(id);
    }
  };

  return (
    <motion.header
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-[#111113]/82 backdrop-blur-lg shadow-lg'
          : 'bg-[#EEF6FC]/80 dark:bg-[#111113]/82 backdrop-blur-md shadow-sm'
      }`}
    >
      {/* Subtle Fixed-Top Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2.5px] bg-transparent z-50"
      >
        <motion.div
          style={{ scaleX }}
          className="h-full w-full origin-left bg-gradient-to-r from-[#006BB6] via-[#25AAE1] to-[#006BB6] dark:from-sky-500 dark:via-cyan-300 dark:to-sky-400"
        />
      </div>

      <div className="w-full max-w-[1680px] mx-auto px-3.5 sm:px-8 lg:px-12 xl:px-14 h-14 sm:h-16 flex items-center justify-between gap-2.5 sm:gap-4 md:gap-8">
        {/* Left: Official NewGen Pharmaceuticals Logo + Wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('top');
          }}
          className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#006BB6] rounded-xl"
        >
          <span className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg bg-white p-0.5 flex items-center justify-center overflow-hidden shadow-xs transition-transform duration-200 group-hover:scale-105 shrink-0">
            <img
              src={COMPANY_INFO.logoUrl}
              alt="NewGen Pharmaceuticals logo"
              referrerPolicy="no-referrer"
              className="h-full w-full object-contain"
            />
          </span>
          <span className="font-display text-[13.5px] sm:text-base font-bold tracking-tight text-zinc-950 dark:text-zinc-50 whitespace-nowrap">
            NewGen International
          </span>
        </a>

        {/* Center: Clean Single-Line Scrollspy Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-400"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#006BB6] dark:hover:text-white ${
                  isActive
                    ? 'text-[#006BB6] dark:text-sky-400 font-semibold'
                    : 'text-zinc-600 dark:text-zinc-400'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-[#006BB6] dark:bg-sky-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Theme Toggle + Crisp Contact Button */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.button
            whileTap={{ scale: 0.94 }}
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="h-10 sm:h-9 min-w-[40px] px-2.5 sm:px-3 rounded-lg bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-[#006BB6] dark:hover:border-sky-400 text-zinc-800 dark:text-zinc-100 inline-flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <AnimatePresence mode="wait" initial={false}>
              {theme === 'dark' ? (
                <motion.span
                  key="sun"
                  initial={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Sun className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-amber-400 shrink-0" />
                  <span className="hidden sm:inline">Light</span>
                </motion.span>
              ) : (
                <motion.span
                  key="moon"
                  initial={{ rotate: 60, opacity: 0, scale: 0.7 }}
                  animate={{ rotate: 0, opacity: 1, scale: 1 }}
                  exit={{ rotate: -60, opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Moon className="h-4 w-4 sm:h-3.5 sm:w-3.5 text-zinc-700 shrink-0" />
                  <span className="hidden sm:inline">Dark</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <button
            type="button"
            onClick={onOpenQuote}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white dark:text-zinc-950 bg-[#006BB6] dark:bg-zinc-100 hover:bg-[#005596] dark:hover:bg-white rounded-lg transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Contact
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden h-10 w-10 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-800 dark:text-zinc-100 flex items-center justify-center cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white/95 dark:bg-[#161618]/95 backdrop-blur-lg shadow-xl rounded-b-2xl"
          >
            <div className="px-4 py-3.5 space-y-1">
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  ...NAV_LINKS,
                  { id: 'quality', label: 'Quality', href: '#quality' },
                  { id: 'contact', label: 'Location', href: '#contact' },
                  { id: 'faq', label: 'FAQ', href: '#faq' },
                ].map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    aria-current={activeSection === link.id ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.id);
                    }}
                    className={`min-h-[44px] flex items-center px-3.5 rounded-lg text-sm font-medium transition-colors ${
                      activeSection === link.id
                        ? 'bg-sky-50 dark:bg-zinc-800 text-[#006BB6] dark:text-sky-400 font-semibold'
                        : 'text-zinc-700 dark:text-zinc-300 bg-zinc-50/70 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-800/70'
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="pt-2.5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full min-h-[44px] px-4 rounded-lg text-sm font-semibold text-white bg-[#006BB6] dark:bg-zinc-100 dark:text-zinc-950 cursor-pointer"
                >
                  Contact / Request Supply Quote
                </button>
                <a
                  href={COMPANY_INFO.phoneHref}
                  className="w-full min-h-[42px] px-4 rounded-lg border border-zinc-200 dark:border-zinc-700 text-xs font-mono font-semibold text-zinc-700 dark:text-zinc-300 flex items-center justify-center tabular-nums"
                >
                  Call Desk: {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
