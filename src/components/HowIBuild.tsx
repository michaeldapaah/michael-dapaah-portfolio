import { howIBuildSteps, howIBuildFlow } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function HowIBuild() {
  return (
    <section className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How I Build"
          title="A practical process from problem to product"
          subtitle="Four stages that guide how I move from understanding a problem to improving a working solution."
        />

        {/* Stages */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {howIBuildSteps.map((step, i) => (
            <div key={step.id} className="card card-hover group relative p-7">
              <span className="font-display text-5xl font-bold text-accent-500/20 transition-colors duration-300 group-hover:text-accent-500/40">
                {step.id}
              </span>
              <h3 className="mt-4 font-display text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-300">{step.text}</p>
              {i < howIBuildSteps.length - 1 && (
                <span className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-ink-500 lg:block">
                  →
                </span>
              )}
            </div>
          ))}
        </div>

        {/* Animated flow */}
        <div className="mt-12 overflow-x-auto">
          <div className="flex min-w-max items-center gap-2 rounded-2xl border p-5" style={{ borderColor: 'var(--border)' }}>
            {howIBuildFlow.map((label, i) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  className="rounded-lg border px-3.5 py-2 font-mono text-xs text-ink-200"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  {label}
                </span>
                {i < howIBuildFlow.length - 1 && (
                  <span className="text-accent-500/50">→</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
