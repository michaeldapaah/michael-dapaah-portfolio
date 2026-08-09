import { Mail, Github, Linkedin, ArrowUpRight, Phone } from 'lucide-react';
import { socialLinks } from '@/data/portfolio';

export default function Contact() {
  return (
    <section id="contact" className="section-py relative overflow-hidden border-t" style={{ borderColor: 'var(--border)' }}>
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 70% 60% at 50% 100%, rgba(6,182,212,0.12), transparent 70%)',
        }}
      />
      <div className="container-px relative mx-auto max-w-4xl text-center">
        <p className="eyebrow">Contact</p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.1]">
          Let's Build Something
          <br />
          <span className="text-gradient">Meaningful.</span>
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-ink-300 sm:text-lg">
          Have an idea, technology challenge, or digital product you'd like to discuss?
          Let's connect.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a href={socialLinks.email} className="btn-primary">
            Email
            <Mail size={16} />
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            LinkedIn
            <Linkedin size={15} />
          </a>
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-ghost"
          >
            GitHub
            <Github size={15} />
          </a>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2">
          <a
            href={socialLinks.email}
            className="font-mono text-sm text-ink-300 transition-colors hover:text-accent-400"
          >
            michaeldapaah0@gmail.com
          </a>
          <a
            href={`tel:${socialLinks.phone}`}
            className="flex items-center gap-1.5 font-mono text-xs text-ink-400 transition-colors hover:text-accent-400"
          >
            <Phone size={11} />
            {socialLinks.phone}
            <ArrowUpRight size={11} className="opacity-50" />
          </a>
        </div>
      </div>
    </section>
  );
}
