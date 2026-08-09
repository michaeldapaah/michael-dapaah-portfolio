import { primaryTechStack, additionalTechAreas } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function TechStack() {
  return (
    <section className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="Technology Stack" title="Tools I work with" />

        <div className="mt-10">
          <p className="eyebrow mb-4">Primary</p>
          <div className="flex flex-wrap gap-2.5">
            {primaryTechStack.map((tech) => (
              <span
                key={tech}
                className="rounded-xl border px-4 py-2.5 text-sm font-medium text-ink-100 transition-colors hover:border-accent-500/40 hover:text-accent-400"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10">
          <p className="eyebrow mb-4">Additional Technical Areas</p>
          <div className="flex flex-wrap gap-2.5">
            {additionalTechAreas.map((area) => (
              <span
                key={area}
                className="rounded-xl border px-4 py-2.5 text-sm text-ink-300 transition-colors hover:border-accent-500/40 hover:text-accent-400"
                style={{ borderColor: 'var(--border)' }}
              >
                {area}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
