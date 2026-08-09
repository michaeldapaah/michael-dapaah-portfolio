import { useState } from 'react';
import { capabilityGroups } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function Skills() {
  const [active, setActive] = useState(capabilityGroups[0].id);
  const current = capabilityGroups.find((g) => g.id === active) ?? capabilityGroups[0];
  const Icon = current.icon;

  return (
    <section id="skills" className="section-py relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="What I Do"
          title="Core capabilities across the technology lifecycle"
          subtitle="Organized into four connected practice areas — from IT operations to product design."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Group selector */}
          <div className="flex flex-col gap-2">
            {capabilityGroups.map((group) => {
              const GroupIcon = group.icon;
              const isActive = group.id === active;
              return (
                <button
                  key={group.id}
                  onClick={() => setActive(group.id)}
                  className={`group flex items-center gap-4 rounded-2xl border p-5 text-left transition-all duration-300 ${
                    isActive
                      ? 'border-accent-500/40 bg-accent-500/5'
                      : 'hover:border-accent-500/20'
                  }`}
                  style={!isActive ? { borderColor: 'var(--border)' } : undefined}
                  aria-pressed={isActive}
                >
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isActive
                        ? 'border-accent-500/40 bg-accent-500/10 text-accent-400'
                        : 'border-current text-ink-400 group-hover:text-accent-400'
                    }`}
                    style={!isActive ? { borderColor: 'var(--border-strong)' } : undefined}
                  >
                    <GroupIcon size={20} />
                  </span>
                  <div className="min-w-0">
                    <h3 className={`font-display text-sm font-semibold sm:text-base ${isActive ? 'text-accent-400' : ''}`}>
                      {group.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-ink-400">
                      {group.skills.length} capabilities
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Skills display */}
          <div className="card p-7 sm:p-9">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-500/30 bg-accent-500/10 text-accent-400">
                <Icon size={20} />
              </span>
              <h3 className="font-display text-lg font-semibold">{current.title}</h3>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {current.skills.map((skill, i) => (
                <span
                  key={skill}
                  className="rounded-lg border px-3.5 py-2 text-sm text-ink-200 transition-colors duration-200 hover:border-accent-500/40 hover:text-accent-400"
                  style={{ borderColor: 'var(--border-strong)' }}
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="mt-8 flex items-center gap-2 border-t pt-6" style={{ borderColor: 'var(--border)' }}>
              <span className="font-mono text-xs text-ink-400">
                {String(capabilityGroups.findIndex((g) => g.id === active) + 1).padStart(2, '0')}
              </span>
              <span className="font-mono text-xs text-ink-500">/</span>
              <span className="font-mono text-xs text-ink-400">
                {String(capabilityGroups.length).padStart(2, '0')}
              </span>
              <span className="ml-2 font-mono text-xs text-ink-400">practice areas</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
