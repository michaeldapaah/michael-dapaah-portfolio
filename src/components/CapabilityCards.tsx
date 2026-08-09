import { valueCards } from '@/data/portfolio';
import SectionHeading from './SectionHeading';

export default function CapabilityCards() {
  return (
    <section className="relative border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="container-px mx-auto max-w-7xl py-16 md:py-20">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {valueCards.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.id}
                className="card card-hover group p-6"
              >
                <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-accent-500/30 bg-accent-500/10 text-accent-400 transition-transform duration-300 group-hover:scale-110">
                  <Icon size={20} />
                </div>
                <h3 className="font-display text-base font-semibold">{card.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-300">{card.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
