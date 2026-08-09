import { MapPin, Circle } from 'lucide-react';
import { experience } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function ExperienceTimeline() {
  return (
    <section id="experience" className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Experience"
          title="Professional experience across technology"
          subtitle="Concise summaries of roles across IT, networking, UAV technology, software development, and customer service."
        />

        <div className="mt-14 max-w-3xl">
          <ol className="relative">
            {/* Vertical line */}
            <span
              className="absolute left-[7px] top-2 h-full w-px"
              style={{ background: 'var(--border-strong)' }}
            />

            {experience.map((item) => (
              <li key={item.id} className="relative pl-10 pb-10 last:pb-0">
                {/* Node */}
                <span
                  className={`absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                    item.ongoing
                      ? 'border-accent-400 bg-accent-500/20'
                      : 'border-accent-500/50 bg-[var(--bg-elev)]'
                  }`}
                >
                  {item.ongoing && <Circle size={4} className="fill-accent-400 text-accent-400" />}
                </span>

                <div className="card card-hover p-6">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <h3 className="font-display text-base font-semibold sm:text-lg">{item.role}</h3>
                      <p className="mt-1 text-sm font-medium text-accent-400">{item.company}</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="font-mono text-xs text-ink-300">{item.period}</p>
                      <p className="mt-1 flex items-center gap-1.5 text-xs text-ink-400 sm:justify-end">
                        <MapPin size={11} />
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {item.summary.map((s, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-ink-300">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-500/60" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
