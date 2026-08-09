import { ArrowUpRight, Mail, Github, Linkedin, ArrowDown } from 'lucide-react';
import { socialLinks } from '@/data/portfolio';
import HeroVisual from './HeroVisual';

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 md:pt-40">
      {/* Background grid + glow */}
      <div className="pointer-events-none absolute inset-0 bg-grid-dark bg-grid-lg opacity-60 dark:opacity-100" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(6,182,212,0.12), transparent 60%)',
        }}
      />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[500px] w-[500px] rounded-full opacity-30 blur-[120px]"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.4), transparent 70%)' }}
      />

      <div className="container-px relative mx-auto max-w-7xl">
        <div className="grid items-center gap-12 pb-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-8 lg:pb-28">
          {/* Text column */}
          <div className="max-w-2xl">
            <p className="eyebrow animate-fade-in">Portfolio · 2026</p>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
              <span className="text-gradient">Michael Teye</span>
              <br />
              <span className="text-gradient">Yaw Dapaah</span>
            </h1>

            <p className="mt-5 font-display text-base font-medium text-accent-400 sm:text-lg">
              Technology Leader · Full Stack Software Engineer · Product Builder
            </p>

            <p className="mt-7 max-w-xl text-lg leading-relaxed text-ink-200 dark:text-ink-200">
              I build digital products and technology solutions that turn real-world
              problems into practical digital experiences.
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ink-300">
              Combining software engineering, AI, product thinking, IT experience, and
              user-centered design to build meaningful technology solutions.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector('#work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="btn-primary"
              >
                View My Work
                <ArrowUpRight size={16} />
              </a>
              <a href={socialLinks.email} className="btn-ghost">
                Let's Connect
                <Mail size={15} />
              </a>
            </div>

            <div className="mt-8 flex items-center gap-5">
              <a
                href={socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-300 transition-colors hover:text-accent-400"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
              <a
                href={socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink-300 transition-colors hover:text-accent-400"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
              <a
                href={socialLinks.email}
                className="text-ink-300 transition-colors hover:text-accent-400"
                aria-label="Email"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          {/* Visual column */}
          <div className="relative hidden lg:block">
            <HeroVisual />
          </div>
        </div>

        {/* Scroll cue */}
        <div className="flex justify-center pb-10">
          <button
            onClick={() => document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })}
            className="group flex flex-col items-center gap-2 text-ink-400 transition-colors hover:text-accent-400"
            aria-label="Scroll to content"
          >
            <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
            <ArrowDown size={16} className="animate-float-slow" />
          </button>
        </div>
      </div>
    </section>
  );
}
