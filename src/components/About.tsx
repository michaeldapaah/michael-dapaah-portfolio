import { ArrowRight } from 'lucide-react';
import { careerEvolution } from '@/data/portfolio';
import SectionHeading from './SectionHeading';
import { useReveal } from '@/hooks/useReveal';

const aboutParagraphs = [
  'I am a Technology Leader and Full Stack Software Engineer with a First Class B.Tech in Computer Science and multidisciplinary experience spanning IT management, enterprise technology support, software engineering, UI/UX design, and digital product development.',
  'My experience has taken me across enterprise technology environments, IT operations, software development, UAV technology, customer-facing roles, and product design.',
  'I enjoy working across the technology lifecycle — understanding a problem, identifying operational needs, designing user experiences, building software, and improving the final solution.',
  'My approach combines technical execution with systems thinking and business-oriented problem solving. I believe technology should not only function correctly but should also solve meaningful problems and create practical value.',
];

export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section id="about" className="section-py relative">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="Who I Am" title="A multidisciplinary technology professional" />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          {/* Narrative */}
          <div ref={ref} className={`reveal ${visible ? 'is-visible' : ''}`}>
            <div className="space-y-5">
              {aboutParagraphs.map((p, i) => (
                <p
                  key={i}
                  className={`text-base leading-relaxed text-ink-200 sm:text-lg ${
                    i === 0 ? 'font-medium' : 'text-ink-300'
                  }`}
                >
                  {p}
                </p>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap gap-3">
              <span className="rounded-full border border-accent-500/30 bg-accent-500/5 px-4 py-1.5 text-xs font-medium text-accent-400">
                First Class B.Tech · Computer Science
              </span>
              <span className="rounded-full border px-4 py-1.5 text-xs font-medium text-ink-300" style={{ borderColor: 'var(--border-strong)' }}>
                Software Engineering
              </span>
              <span className="rounded-full border px-4 py-1.5 text-xs font-medium text-ink-300" style={{ borderColor: 'var(--border-strong)' }}>
                IT Management
              </span>
              <span className="rounded-full border px-4 py-1.5 text-xs font-medium text-ink-300" style={{ borderColor: 'var(--border-strong)' }}>
                Product Design
              </span>
            </div>
          </div>

          {/* Career evolution visual */}
          <div className="relative">
            <p className="eyebrow mb-6">Career Evolution</p>
            <ol className="relative space-y-0">
              {careerEvolution.map((stage, i) => (
                <li key={stage} className="group relative flex items-center gap-4 py-3">
                  <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-accent-500/30 bg-accent-500/10 font-mono text-xs font-semibold text-accent-400">
                    {String(i + 1).padStart(2, '0')}
                    {i < careerEvolution.length - 1 && (
                      <span
                        className="absolute left-1/2 top-full h-[28px] w-px -translate-x-1/2"
                        style={{ background: 'var(--border-strong)' }}
                      />
                    )}
                  </div>
                  <span className="text-sm font-medium text-ink-200 transition-colors group-hover:text-accent-400 sm:text-base">
                    {stage}
                  </span>
                  {i < careerEvolution.length - 1 && (
                    <ArrowRight
                      size={14}
                      className="ml-auto text-ink-500 opacity-0 transition-opacity group-hover:opacity-100"
                    />
                  )}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
