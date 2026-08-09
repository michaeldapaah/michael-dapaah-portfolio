import { brandPillars, careerDirectionAreas } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export function BrandPillars() {
  return (
    <section className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What Drives Me"
          title="Technology with purpose"
          align="center"
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {brandPillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <article
                key={pillar.id}
                className="card card-hover group relative overflow-hidden p-7 text-center"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-accent-500/30 bg-accent-500/10 text-accent-400 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={24} />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent-400">
                  {pillar.label}
                </p>
                <h3 className="mt-2 font-display text-lg font-semibold">{pillar.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{pillar.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function PersonalApproach() {
  return (
    <section className="section-py relative overflow-hidden border-t" style={{ borderColor: 'var(--border)' }}>
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background: 'radial-gradient(ellipse 60% 40% at 50% 50%, rgba(6,182,212,0.08), transparent 70%)',
        }}
      />
      <div className="container-px relative mx-auto max-w-4xl">
        <p className="eyebrow text-center">Technology With Purpose</p>
        <blockquote className="mt-6 space-y-6 text-center font-display text-2xl font-medium leading-[1.4] tracking-tight sm:text-3xl lg:text-[2.5rem] lg:leading-[1.35]">
          <p>
            <span className="text-gradient">I believe technology is most valuable when it solves a real problem.</span>
          </p>
        </blockquote>
        <div className="mx-auto mt-8 max-w-2xl space-y-4 text-center text-base leading-relaxed text-ink-300 sm:text-lg">
          <p>
            Whether I'm managing an IT environment, developing software, designing a product
            experience, exploring an AI solution, or digitizing a business process, I focus on
            understanding the problem first and choosing technology that creates practical value.
          </p>
        </div>
      </div>
    </section>
  );
}

export function CareerDirection() {
  return (
    <section className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading eyebrow="What I'm Building Toward" title="Where I'm headed" />

        <div className="mt-10 max-w-2xl space-y-4 text-base leading-relaxed text-ink-200 sm:text-lg">
          <p>
            I'm interested in opportunities where software engineering, AI, product development,
            and technology leadership come together.
          </p>
          <p className="text-ink-300">
            My goal is to continue building practical digital products while growing as a technology
            leader who can understand business problems, work across disciplines, and turn ideas
            into useful technology.
          </p>
        </div>

        <div className="mt-10 flex flex-wrap gap-3">
          {careerDirectionAreas.map((area) => (
            <span
              key={area}
              className="rounded-full border border-accent-500/25 bg-accent-500/5 px-4 py-2 text-sm font-medium text-accent-400"
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
