import { certificationGroups } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function Certifications() {
  return (
    <section id="certifications" className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Professional Training & Certifications"
          title="Training across technology, systems, design, and leadership"
        />

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {certificationGroups.map((group) => (
            <article key={group.id} className="card p-6">
              <h3 className="font-display text-sm font-semibold uppercase tracking-[0.12em] text-accent-400">
                {group.title}
              </h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-200">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-500/60" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
