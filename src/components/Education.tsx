import { GraduationCap, Award } from 'lucide-react';
import { education } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function Education() {
  return (
    <section className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="Education" title="Academic background" />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {education.map((item) => (
            <article key={item.id} className="card card-hover p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/30 bg-accent-500/10 text-accent-400">
                <GraduationCap size={20} />
              </div>
              <h3 className="font-display text-base font-semibold leading-snug">{item.degree}</h3>
              <p className="mt-2 text-sm font-medium text-ink-200">{item.institution}</p>
              <p className="mt-1 font-mono text-xs text-ink-400">{item.period}</p>

              {item.highlight && (
                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-signal-500/30 bg-signal-500/10 px-3 py-1.5 text-xs font-medium text-signal-400">
                  <Award size={13} />
                  {item.highlight}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
