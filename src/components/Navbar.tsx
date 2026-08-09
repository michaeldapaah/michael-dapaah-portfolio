import { useEffect, useState } from 'react';
import { Menu, X, Moon, Sun, ArrowUpRight } from 'lucide-react';
import { navItems, socialLinks } from '@/data/portfolio';
import { useScrolled } from '@/hooks/useScrolled';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

export default function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const scrolled = useScrolled(32);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>('#home');

  useEffect(() => {
    const sections = navItems
      .map((n) => document.querySelector(n.href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b py-3 backdrop-blur-xl'
            : 'border-b border-transparent py-5'
        }`}
        style={{
          backgroundColor: scrolled ? 'var(--bg-elev)' : 'transparent',
          borderColor: scrolled ? 'var(--border)' : 'transparent',
        }}
      >
        <nav className="container-px mx-auto flex max-w-7xl items-center justify-between">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNav('#home');
            }}
            className="group flex items-center gap-2.5"
            aria-label="Michael Teye Yaw Dapaah — home"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent-500/40 bg-accent-500/10 font-display text-sm font-bold text-accent-400 transition-transform duration-300 group-hover:scale-110">
              M
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-tight sm:block">
              Michael Dapaah
            </span>
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <button
                  onClick={() => handleNav(item.href)}
                  className={`nav-link link-underline ${
                    active === item.href ? '!text-accent-400' : ''
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              onClick={onToggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-300 hover:border-accent-500/60 hover:text-accent-400"
              style={{ borderColor: 'var(--border-strong)' }}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <a
              href={socialLinks.email}
              className="btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
            >
              Let's Connect
              <ArrowUpRight size={15} />
            </a>

            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border lg:hidden"
              style={{ borderColor: 'var(--border-strong)' }}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-40 lg:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          className={`absolute inset-0 bg-black/60 transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-[82%] max-w-sm border-l p-6 pt-24 transition-transform duration-400 ease-out ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--border)' }}
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item, i) => (
              <li
                key={item.href}
                style={{ transitionDelay: open ? `${i * 50 + 100}ms` : '0ms' }}
                className={`transform transition-all duration-500 ${
                  open ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                }`}
              >
                <button
                  onClick={() => handleNav(item.href)}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-left text-base font-medium transition-colors ${
                    active === item.href ? 'text-accent-400' : 'hover:text-accent-400'
                  }`}
                  style={active === item.href ? { backgroundColor: 'var(--bg-subtle)' } : undefined}
                >
                  {item.label}
                  <ArrowUpRight size={16} className="opacity-40" />
                </button>
              </li>
            ))}
          </ul>
          <a
            href={socialLinks.email}
            onClick={() => setOpen(false)}
            className="btn-primary mt-6 w-full"
          >
            Let's Connect
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </>
  );
}
