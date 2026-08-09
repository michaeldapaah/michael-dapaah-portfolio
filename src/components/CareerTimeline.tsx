import { careerTimeline } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function CareerTimeline() {
  return (
    <section className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Career Timeline"
          title="The path so far"
          subtitle="An overview of key milestones. Overlapping dates reflect concurrent roles and study."
        />

        <div className="mt-14 overflow-x-auto pb-4">
          <ol className="flex min-w-max items-stretch gap-3">
            {careerTimeline.map((item, i) => (
              <li key={`${item.year}-${i}`} className="flex items-stretch gap-3">
                <div className="card card-hover w-[200px] shrink-0 p-5">
                  <span className="font-display text-2xl font-bold text-accent-400">{item.year}</span>
                  <p className="mt-2 text-sm leading-relaxed text-ink-200">{item.label}</p>
                </div>
                {i < careerTimeline.length - 1 && (
                  <span className="flex items-center text-accent-500/40">↓</span>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
