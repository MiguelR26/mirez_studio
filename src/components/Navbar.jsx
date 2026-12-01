import { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react';
import { FOCUS_RING as focusRing } from '../constants/site';

export function BrandLogo({ className = '' }) {
  return (
    <a
      href="#inicio"
      className={`group inline-flex items-center gap-2.5 rounded-lg ${focusRing} ${className}`}
    >
      <div className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-zinc-200 bg-white shadow-sm transition-all duration-300 group-hover:border-indigo-400/60 dark:border-white/15 dark:bg-white/[0.04] dark:shadow-[0_0_20px_rgba(99,102,241,0.18)] dark:group-hover:border-indigo-400/40 dark:group-hover:shadow-[0_0_24px_rgba(99,102,241,0.35)]">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-zinc-900 dark:text-white"
        >
          <path
            d="M4 19V5L12 13L20 5V19"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="18.5" r="1.6" className="fill-indigo-600 dark:fill-[#67E8F9]" />
        </svg>
      </div>
      <span className="font-display text-[15px] font-semibold tracking-tight text-zinc-950 dark:text-white">
        Mirez<span className="font-normal text-zinc-500 dark:text-zinc-400"> Studio</span>
      </span>
    </a>
  );
}

function ThemeToggleButton({ theme, onToggleTheme }) {
  const isDark = theme === 'dark';
  const label = isDark ? 'Activar modo claro' : 'Activar modo oscuro';

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={label}
      title={label}
      className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors duration-200 hover:border-zinc-300 hover:bg-zinc-100 hover:text-zinc-950 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:shadow-none dark:hover:border-white/20 dark:hover:bg-white/[0.08] dark:hover:text-white ${focusRing}`}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </button>
  );
}

export default function Navbar({ theme, onToggleTheme, onOpenContact }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Inicio', href: '#inicio' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Enfoque', href: '#enfoque' },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-zinc-200/80 bg-[#F8F9FC]/85 backdrop-blur-xl dark:border-white/[0.07] dark:bg-[#060608]/80'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <BrandLogo />

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`rounded-md px-1 py-0.5 text-sm text-zinc-600 transition-colors duration-200 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white ${focusRing}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggleButton theme={theme} onToggleTheme={onToggleTheme} />
          <button
            type="button"
            onClick={() => onOpenContact('')}
            className={`group inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-zinc-900 bg-zinc-950 px-4 py-1.5 text-sm font-medium text-white transition-all duration-200 hover:bg-zinc-800 dark:border-white/15 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
          >
            Consultar proyecto
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggleButton theme={theme} onToggleTheme={onToggleTheme} />
          <button
            type="button"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-700 shadow-xs transition-colors hover:bg-zinc-100 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300 dark:shadow-none dark:hover:bg-white/[0.08] ${focusRing}`}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-b border-zinc-200 bg-white/95 px-6 py-5 shadow-lg backdrop-blur-xl dark:border-white/10 dark:bg-[#0A0A0E]/95 dark:shadow-none md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`rounded-md py-1 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white ${focusRing}`}
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact('');
              }}
              className={`mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-full bg-zinc-950 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-white dark:text-zinc-950 dark:hover:bg-zinc-200 ${focusRing}`}
            >
              Consultar proyecto
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
