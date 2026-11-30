import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';

export type CaseStudyNav = {
  prevName: string | null;
  nextName: string | null;
  onPrev: () => void;
  onNext: () => void;
};

type Props = {
  planetName: string;
  category: string;
  accent: string;
  nav: CaseStudyNav;
  onBack: () => void;
};

const SECTIONS = [
  { id: '01', title: 'Project Introduction', text: 'Placeholder for the project introduction — what the project is and why it exists.' },
  { id: '02', title: 'Project Brief', text: 'Placeholder for the project brief — the goals, constraints and audience.' },
  { id: '03', title: 'Research & Ideation', text: 'Placeholder for research and ideation — discovery, insights and early explorations.' },
  { id: '04', title: 'Design Process', text: 'Placeholder for the design process — iterations, decisions and craft.' },
  { id: '05', title: 'Final Outcome', text: 'Placeholder for the final outcome — the shipped work and its impact.' },
];

function ImagePlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-[16/9] w-full items-center justify-center border border-white/10 bg-white/[0.03]">
      <span className="text-[10px] uppercase tracking-[0.3em] text-white/30">{label}</span>
    </div>
  );
}

export function CaseStudy({ planetName, category, accent, nav, onBack }: Props) {
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#05030e]">
      <div
        className="pointer-events-none fixed inset-x-0 top-0 h-px opacity-70"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      <div className="mx-auto max-w-4xl px-6 py-12 md:px-10 md:py-16">
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-cyan-200"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
          Back to solar system
        </button>

        <header className="mt-12 border-b border-white/10 pb-10">
          <p className="text-[10px] uppercase tracking-[0.35em]" style={{ color: accent }}>
            {category}
          </p>
          <h1 className="mt-4 text-4xl font-light uppercase tracking-tight text-white md:text-6xl">
            {planetName}
          </h1>
        </header>

        <main className="mt-14 space-y-20">
          {SECTIONS.map((s, i) => (
            <section key={s.id} className="grid gap-8 md:grid-cols-[80px_1fr]">
              <span className="font-mono text-xs text-white/25 md:pt-2">{s.id}</span>
              <div>
                <h2 className="text-2xl font-light tracking-tight text-white md:text-3xl">{s.title}</h2>
                <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
                  {s.text}
                </p>
                <div className="mt-8">
                  <ImagePlaceholder label={`${s.title} image placeholder`} />
                </div>
                {i === 4 && (
                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    <ImagePlaceholder label="Detail 1" />
                    <ImagePlaceholder label="Detail 2" />
                  </div>
                )}
              </div>
            </section>
          ))}
        </main>

        <nav className="mt-24 flex flex-col gap-4 border-t border-white/10 py-10 sm:flex-row sm:items-center sm:justify-between">
          <button
            onClick={nav.onPrev}
            disabled={!nav.prevName}
            className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-cyan-200 disabled:opacity-30 disabled:hover:text-white/50"
          >
            <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
            {nav.prevName ?? 'Previous project'}
          </button>
          <button
            onClick={onBack}
            className="text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-cyan-200"
          >
            Back to solar system
          </button>
          <button
            onClick={nav.onNext}
            disabled={!nav.nextName}
            className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-cyan-200 disabled:opacity-30 disabled:hover:text-white/50"
          >
            {nav.nextName ?? 'Next project'}
            <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
          </button>
        </nav>
      </div>
    </div>
  );
}
