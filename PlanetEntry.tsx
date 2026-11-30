import { ArrowLeft, ChevronRight } from 'lucide-react';

type Props = {
  planetName: string;
  category: string;
  description: string;
  color: string;
  accent: string;
  onBack: () => void;
  onEnter: () => void;
};

export function PlanetEntry({ planetName, category, description, color, accent, onBack, onEnter }: Props) {
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#05030e]/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-full max-w-5xl flex-col px-6 py-10 md:px-12">
        <button
          onClick={onBack}
          className="group inline-flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/60 transition-colors hover:text-cyan-200"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
          Back to solar system
        </button>

        <div className="mt-14 flex flex-1 flex-col items-center gap-12 md:mt-20 md:flex-row md:items-center md:gap-20">
          {/* circular planet visual */}
          <div className="relative h-52 w-52 shrink-0 md:h-72 md:w-72">
            <div
              className="absolute inset-0 rounded-full blur-2xl opacity-30"
              style={{ background: accent }}
            />
            <div
              className="relative h-full w-full rounded-full border border-white/10"
              style={{
                background: `radial-gradient(circle at 32% 30%, ${accent}55, ${color} 55%, #05030e 100%)`,
                boxShadow: `inset -18px -14px 50px rgba(0,0,0,0.75), 0 0 60px ${accent}22`,
              }}
            />
            <div
              className="absolute -right-6 top-1/2 h-px w-24 -rotate-12 opacity-60"
              style={{ background: `linear-gradient(90deg, transparent, ${accent})` }}
            />
          </div>

          {/* text column on a soft dark gradient — no box edges */}
          <div className="relative flex-1">
            <div
              className="pointer-events-none absolute -inset-x-10 -inset-y-12 -z-10 rounded-[80px] opacity-90 blur-2xl"
              style={{
                background:
                  'radial-gradient(ellipse at 30% 40%, rgba(8,12,32,0.92) 0%, rgba(6,9,26,0.65) 55%, rgba(5,3,14,0) 100%)',
              }}
            />

            <p className="text-[11px] uppercase tracking-[0.4em] text-[#ff9d5c]">{category}</p>

            <h1 className="mt-5 text-5xl font-light uppercase leading-[1.02] tracking-tight text-white md:text-7xl">
              {planetName}
            </h1>

            <p className="mt-7 max-w-md text-[15px] font-light leading-[1.75] tracking-wide text-white/75 md:text-base">
              {description}
            </p>

            <button
              onClick={onEnter}
              className="group mt-11 inline-flex items-center gap-3 border border-white/40 bg-white/[0.05] px-9 py-4 text-[11px] uppercase tracking-[0.34em] text-white transition-all duration-300 hover:border-cyan-200/70 hover:bg-cyan-300/10 hover:shadow-[0_0_24px_rgba(110,200,255,0.2)]"
            >
              Enter Planet
              <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
