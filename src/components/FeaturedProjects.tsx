import { ArrowRight } from 'lucide-react';
import type { Project } from '@/data/portfolio';
import { projects } from '@/data/portfolio';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';

interface FeaturedProjectsProps {
  onOpenCaseStudy: (project: Project) => void;
}

export default function FeaturedProjects({ onOpenCaseStudy }: FeaturedProjectsProps) {
  const featured = projects.filter((p) => p.featured);
  const additional = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Selected Work"
          title="Digital products, software, and design"
          subtitle="A selection of digital products, software applications, and product design work."
        />

        {/* Featured projects */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:gap-6">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} onOpen={onOpenCaseStudy} index={i} />
          ))}
        </div>

        {/* Additional projects */}
        {additional.length > 0 && (
          <>
            <div className="mt-16 flex items-center gap-4">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.15em] text-ink-300">
                Additional Technical Projects
              </h3>
              <span className="h-px flex-1" style={{ background: 'var(--border)' }} />
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
              {additional.map((project, i) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={onOpenCaseStudy}
                  index={featured.length + i}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export { projects };
void ArrowRight;
