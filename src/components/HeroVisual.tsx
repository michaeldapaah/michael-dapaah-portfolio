import { useEffect, useRef } from 'react';

/**
 * Abstract system/network visualization: IDEA → DESIGN → CODE → PRODUCT
 * Subtle animated SVG with flowing connection lines and pulsing nodes.
 */
export default function HeroVisual() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return;
    const el = containerRef.current;
    if (!el) return;
    let raf = 0;
    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      el.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg)`;
      raf = 0;
    };
    el.addEventListener('mousemove', onMove);
    return () => {
      el.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  const nodes = [
    { id: 'idea', label: 'Idea', x: 80, y: 60, color: '#67e8f9' },
    { id: 'design', label: 'Design', x: 360, y: 40, color: '#22d3ee' },
    { id: 'code', label: 'Code', x: 150, y: 230, color: '#0891b2' },
    { id: 'product', label: 'Product', x: 430, y: 250, color: '#06b6d4' },
  ];

  const edges = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [1, 2],
  ];

  return (
    <div
      ref={containerRef}
      className="relative mx-auto aspect-square w-full max-w-[460px] transition-transform duration-300 ease-out"
      style={{ transformStyle: 'preserve-3d' }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-[15%] rounded-full opacity-40 blur-[80px]"
        style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.5), transparent 70%)' }}
      />

      <svg
        viewBox="0 0 520 320"
        className="relative h-full w-full"
        fill="none"
        role="img"
        aria-label="Network visualization connecting Idea, Design, Code, and Product"
      >
        {/* Edges */}
        {edges.map(([a, b], i) => {
          const na = nodes[a];
          const nb = nodes[b];
          return (
            <g key={i}>
              <line
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke="rgba(103,232,249,0.18)"
                strokeWidth="1.5"
              />
              <line
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                stroke="rgba(34,211,238,0.6)"
                strokeWidth="1.5"
                strokeDasharray="6 14"
                className="animate-dash-flow"
                style={{ animationDelay: `${i * 0.4}s` }}
              />
            </g>
          );
        })}

        {/* Nodes */}
        {nodes.map((n, i) => (
          <g key={n.id} style={{ animationDelay: `${i * 0.3}s` }}>
            <circle cx={n.x} cy={n.y} r="28" fill={n.color} opacity="0.08" />
            <circle
              cx={n.x}
              cy={n.y}
              r="28"
              fill="none"
              stroke={n.color}
              strokeWidth="1.5"
              opacity="0.35"
              className="origin-center animate-pulse-ring"
              style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
            />
            <circle cx={n.x} cy={n.y} r="9" fill={n.color} />
            <circle cx={n.x} cy={n.y} r="4" fill="#070a12" opacity="0.5" />
            <text
              x={n.x}
              y={n.y + 52}
              textAnchor="middle"
              className="font-mono"
              fontSize="11"
              fill="rgba(185,192,212,0.85)"
              style={{ letterSpacing: '0.15em', textTransform: 'uppercase' }}
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>

      {/* Floating accent chips */}
      <div className="pointer-events-none absolute -left-6 top-8 animate-float-slow rounded-lg border border-accent-500/20 bg-accent-500/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-accent-300">
        Systems
      </div>
      <div
        className="pointer-events-none absolute -right-2 bottom-12 animate-float-slow rounded-lg border border-signal-500/20 bg-signal-500/5 px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest text-signal-400"
        style={{ animationDelay: '2s' }}
      >
        AI
      </div>
    </div>
  );
}
