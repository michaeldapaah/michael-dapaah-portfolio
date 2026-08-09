import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { statusStyles } from '@/utils/statusStyles';

interface ProjectCardProps {
  project: Project;
  onOpen: (project: Project) => void;
  index: number;
}

export default function ProjectCard({ project, onOpen, index }: ProjectCardProps) {
  const isLarge = project.size === 'large';

  return (
    <article
      className={`card card-hover group relative flex flex-col overflow-hidden ${
        isLarge ? 'lg:col-span-2' : ''
      }`}
    >
      {/* Visual / placeholder */}
      <button
        onClick={() => onOpen(project)}
        className={`relative block w-full overflow-hidden text-left ${
          isLarge ? 'aspect-[16/9] lg:aspect-[21/9]' : 'aspect-[16/10]'
        }`}
        aria-label={`View case study: ${project.title}`}
      >

        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
        
        {project.mainImage ? (
          <img
            src={project.mainImage}
            alt={`${project.title} screenshot`}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <>
            <div className="absolute inset-0 bg-grid-dark bg-grid-sm opacity-30" />
        
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400">
                Add Project Screenshot
              </span>
        
              <span className="font-display text-2xl font-bold tracking-tight text-ink-100 opacity-80 sm:text-3xl">
                {project.title}
              </span>
            </div>
          </>
        )}
        {/* <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
        <div className="absolute inset-0 bg-grid-dark bg-grid-sm opacity-30" /> */}



        {/* Abstract label composition
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
          <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-400">
            Add Project Screenshot
          </span>
          <span className="font-display text-2xl font-bold tracking-tight text-ink-100 opacity-80 transition-transform duration-500 group-hover:scale-105 sm:text-3xl">
            {project.title}
          </span>
        </div> */}

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-black/40 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="font-mono text-xs text-white/80">{String(index + 1).padStart(2, '0')} — Case Study</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </button>

      {/* Meta */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-400">
              {project.category}
            </p>
            <h3 className="mt-2 font-display text-lg font-semibold sm:text-xl">{project.title}</h3>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium ${statusStyles(project.status)}`}>
            {project.status}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-ink-300">{project.summary}</p>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, isLarge ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border px-2.5 py-1 font-mono text-[11px] text-ink-300"
              style={{ borderColor: 'var(--border)' }}
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-6 flex items-center justify-between border-t pt-4" style={{ borderColor: 'var(--border)' }}>
          <span className="text-xs text-ink-400">{project.role}</span>
          <button
            onClick={() => onOpen(project)}
            className="link-underline text-sm font-medium text-accent-400"
          >
            View Case Study
          </button>
        </div>
      </div>
    </article>
  );
}
