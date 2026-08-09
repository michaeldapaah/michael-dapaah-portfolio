import { useEffect, useCallback } from 'react';
import { X, ArrowRight, ExternalLink, Monitor } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { projects } from '@/data/portfolio';
import { statusStyles } from '@/utils/statusStyles';

interface CaseStudyProps {
  project: Project | null;
  onClose: () => void;
  onNavigate: (project: Project) => void;
}

export default function CaseStudy({ project, onClose, onNavigate }: CaseStudyProps) {
  const handleKey = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    },
    [onClose]
  );

  useEffect(() => {
    if (project) {
      document.addEventListener('keydown', handleKey);
      document.body.style.overflow = 'hidden';
      return () => {
        document.removeEventListener('keydown', handleKey);
        document.body.style.overflow = '';
      };
    }
  }, [project, handleKey]);

  if (!project) return null;

  const currentIndex = projects.findIndex((p) => p.id === project.id);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="fixed inset-0 z-[100] overflow-y-auto" role="dialog" aria-modal="true" aria-label={`${project.title} case study`}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />

      <div className="relative min-h-full flex items-start justify-center p-0 sm:p-4 md:p-8">
        <div
          className="relative w-full max-w-5xl overflow-hidden rounded-none border sm:rounded-3xl animate-fade-up"
          style={{ backgroundColor: 'var(--bg-elev)', borderColor: 'var(--border-strong)' }}
        >
          {/* Close */}
          <button
            onClick={onClose}
            className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border bg-black/30 text-white backdrop-blur-md transition-colors hover:bg-black/50"
            style={{ borderColor: 'rgba(255,255,255,0.15)' }}
            aria-label="Close case study"
          >
            <X size={18} />
          </button>
          {/* Hero banner */}
          <div className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${project.accent} sm:aspect-[21/9]`}>
            {project.mainImage ? (
              <img
                src={project.mainImage}
                alt={`${project.title} main screenshot`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="absolute inset-0 bg-grid-dark bg-grid-sm opacity-30" />
            )}
          </div>
          
          {/* <div className={`relative aspect-[16/9] w-full overflow-hidden bg-gradient-to-br ${project.accent} sm:aspect-[21/9]`}>
            <div className="absolute inset-0 bg-grid-dark bg-grid-sm opacity-30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <Monitor size={28} className="text-ink-300" />
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400">
                Add Project Screenshot
              </span>
              <span className="font-display text-2xl font-bold tracking-tight text-ink-100 opacity-80 sm:text-4xl">
                {project.title}
              </span>
            </div>
          </div> */}

          {/* Body */}
          <div className="p-6 sm:p-10 lg:p-12">
            {/* Header */}
            <div className="flex flex-col gap-4 border-b pb-8 sm:flex-row sm:items-start sm:justify-between" style={{ borderColor: 'var(--border)' }}>
              <div className="max-w-2xl">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-400">{project.category}</p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">{project.title}</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-300 sm:text-lg">{project.description}</p>
              </div>
              <div className="flex shrink-0 flex-col items-start gap-3 sm:items-end">
                <span className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyles(project.status)}`}>
                  {project.status}
                </span>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink-500">Role</p>
                  <p className="mt-1 text-sm font-medium text-ink-200">{project.role}</p>
                </div>
              </div>
            </div>

            {/* Case study sections */}
            <div className="mt-8 space-y-8">
              {project.sections.map((section) => (
                <div key={section.heading}>
                  <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
                    {section.heading}
                  </h3>
                  {section.body && (
                    <p className="mt-3 text-base leading-relaxed text-ink-200">{section.body}</p>
                  )}
                  {section.bullets && (
                    <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {section.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-3 rounded-lg border p-3 text-sm text-ink-200"
                          style={{ borderColor: 'var(--border)' }}
                        >
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>

            {/* Technologies */}
            <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
                Technology & Tools
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border px-3.5 py-1.5 font-mono text-xs text-ink-200"
                    style={{ borderColor: 'var(--border-strong)' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Gallery placeholders */}
            {project.galleryLabels && project.galleryLabels.length > 0 && (
              <div className="mt-10 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
                <h3 className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-accent-400">
                  Project Visuals
                </h3>
                <p className="mt-2 text-sm text-ink-400">Screenshots and visuals will be added here.</p>
                <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {project.galleryLabels.map((item) => (
                    <div
                      key={item.label}
                      className="flex aspect-[16/10] flex-col items-center justify-center rounded-xl border bg-gradient-to-br from-accent-500/5 to-transparent p-4 text-center"
                      style={{ borderColor: 'var(--border)' }}
                    >
                      <img
                        src={item.image}
                        alt={item.label}
                        className="w-full h-full object-cover"
                      />
                  
                      <span className="mt-2 font-mono text-[10px] uppercase tracking-wider text-ink-400">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Links */}
            {project.links && project.links.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-ghost"
                  >
                    {link.label}
                    <ExternalLink size={14} />
                  </a>
                ))}
              </div>
            )}

            {/* Next project */}
            <div className="mt-12 border-t pt-8" style={{ borderColor: 'var(--border)' }}>
              <button
                onClick={() => onNavigate(nextProject)}
                className="group flex w-full items-center justify-between rounded-2xl border p-5 text-left transition-colors hover:border-accent-500/40"
                style={{ borderColor: 'var(--border)' }}
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink-500">Next Project</p>
                  <p className="mt-1 font-display text-lg font-semibold transition-colors group-hover:text-accent-400">
                    {nextProject.title}
                  </p>
                </div>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border transition-all group-hover:border-accent-500/40 group-hover:bg-accent-500/10" style={{ borderColor: 'var(--border-strong)' }}>
                  <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
