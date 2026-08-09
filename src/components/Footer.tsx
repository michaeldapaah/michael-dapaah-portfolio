import { Linkedin, Github, Mail, ArrowUp } from 'lucide-react';
import { socialLinks, navItems } from '@/data/portfolio';

export default function Footer() {
  const handleNav = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t pt-16 pb-8" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-accent-500/40 bg-accent-500/10 font-display text-sm font-bold text-accent-400">
                M
              </span>
              <span className="font-display text-sm font-semibold">Michael Dapaah</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
              Michael Teye Yaw Dapaah — Technology Leader, Full Stack Software Engineer, and
              Product Builder.
            </p>
            <div className="mt-5 flex items-center gap-4">
              <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-ink-400 transition-colors hover:text-accent-400" aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
              <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-ink-400 transition-colors hover:text-accent-400" aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href={socialLinks.email} className="text-ink-400 transition-colors hover:text-accent-400" aria-label="Email">
                <Mail size={18} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => handleNav(item.href)}
                    className="text-sm text-ink-300 transition-colors hover:text-accent-400"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-400">Contact</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a href={socialLinks.email} className="text-sm text-ink-300 transition-colors hover:text-accent-400">
                  michaeldapaah0@gmail.com
                </a>
              </li>
              <li>
                <a href={socialLinks.linkedin} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-300 transition-colors hover:text-accent-400">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={socialLinks.github} target="_blank" rel="noopener noreferrer" className="text-sm text-ink-300 transition-colors hover:text-accent-400">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t pt-6 sm:flex-row" style={{ borderColor: 'var(--border)' }}>
          <p className="text-center font-mono text-xs text-ink-400 sm:text-left">
            © 2026 Michael Teye Yaw Dapaah
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 text-xs text-ink-400 transition-colors hover:text-accent-400"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp size={13} />
          </button>
        </div>
      </div>
    </footer>
  );
}
