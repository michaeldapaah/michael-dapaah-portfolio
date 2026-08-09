import { languages } from '@/data/portfolio';

export default function Languages() {
  return (
    <section className="py-12 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <p className="eyebrow">Languages</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {languages.map((lang) => (
              <span
                key={lang.name}
                className="rounded-full border px-5 py-2.5 text-sm font-medium"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                {lang.name}
                {lang.proficiency && (
                  <span className="ml-2 text-xs text-accent-400">· {lang.proficiency}</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
