import { useEffect, useState } from 'react';
import { Radar, Satellite, Signal, Gauge, ChevronRight, Navigation } from 'lucide-react';
import { HoverInfo } from '@/data/portfolio';

function useClock() {
  const [now, setNow] = useState('--:--:--');
  useEffect(() => {
    const tick = () => {
      const d = new Date();
      setNow(
        [d.getHours(), d.getMinutes(), d.getSeconds()]
          .map((n) => String(n).padStart(2, '0'))
          .join(':')
      );
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return now;
}

function Corner() {
  return (
    <svg className="h-4 w-4 text-white/25" viewBox="0 0 16 16" fill="none">
      <path d="M1 6V1h5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M15 10v5h-5" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function StatusItem({
  icon: Icon,
  label,
  value,
  pulse,
}: {
  icon: typeof Signal;
  label: string;
  value: string;
  pulse?: boolean;
}) {
  return (
    <div className="flex items-center gap-2.5">
      <Icon className="h-3.5 w-3.5 text-cyan-200/70" strokeWidth={1.5} />
      <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">{label}</span>
      <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-cyan-100/90">
        {pulse && <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse shadow-[0_0_6px_rgba(110,231,183,0.9)]" />}
        {value}
      </span>
    </div>
  );
}

type Props = {
  launched: boolean;
  systemMode: boolean;
  hover: HoverInfo | null;
  onLaunch: () => void;
  onNavigate: (dest: 'about' | 'contact') => void;
};

export function Hud({ launched, systemMode, hover, onLaunch, onNavigate }: Props) {
  const time = useClock();

  return (
    <div className="pointer-events-none absolute inset-0 select-none font-sans">
      {/* top left: identity */}
      <header className="absolute left-6 top-6 md:left-10 md:top-9">
        <h1 className="text-sm font-medium uppercase tracking-[0.42em] text-white md:text-base">
          Pranjali Dimri
        </h1>
        <p className="mt-2 text-[10px] uppercase tracking-[0.3em] text-white/45 md:text-[11px]">
          Interaction Design / Creative Universe
        </p>
      </header>

      {/* top right: nav or coordinates */}
      {systemMode ? (
        <nav className="pointer-events-auto absolute right-6 top-6 flex items-center gap-5 md:right-10 md:top-9 md:gap-8">
          {(['About', 'Resume', 'Contact'] as const).map((item) => (
            <button
              key={item}
              onClick={() => item !== 'Resume' && onNavigate(item.toLowerCase() as 'about' | 'contact')}
              className="text-[10px] uppercase tracking-[0.3em] text-white/55 transition-colors hover:text-cyan-200"
            >
              {item}
            </button>
          ))}
        </nav>
      ) : (
        <div className="absolute right-6 top-6 hidden text-right md:right-10 md:top-9 md:block">
          <p className="text-[10px] uppercase tracking-[0.28em] text-white/40">Coordinates</p>
          <p className="mt-1.5 font-mono text-[11px] tracking-[0.12em] text-cyan-100/80">
            RA 14h 29m 43s / DEC −62° 40′ 46″
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-[0.12em] text-cyan-100/50">
            SOL 001 · SECTOR 7G · {time} UTC
          </p>
        </div>
      )}

      {!systemMode && (
        <>
          {/* bottom left: intro + launch */}
          <div className="absolute bottom-8 left-6 max-w-xl md:bottom-12 md:left-10">
            <h2 className="text-[13vw] font-light leading-[0.95] tracking-tight text-white sm:text-6xl md:text-7xl">
              <span className="bg-gradient-to-r from-white via-[#d8ccff] to-[#8fb4ff] bg-clip-text text-transparent">
                A Universe
              </span>
              <br />
              <span className="italic text-[#ff9d5c]">of Ideas.</span>
            </h2>
            <p className="mt-4 max-w-sm text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
              Exploring creativity, one world at a time.
            </p>

            <button
              onClick={onLaunch}
              disabled={launched}
              className="group pointer-events-auto mt-8 inline-flex items-center gap-3 border border-white/25 bg-white/[0.04] px-7 py-3.5 text-[11px] uppercase tracking-[0.32em] text-white backdrop-blur-sm transition-all duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:shadow-[0_0_30px_rgba(110,200,255,0.25)] disabled:opacity-50 md:px-9 md:py-4"
            >
              {launched ? 'Journey begun' : 'Launch Experience'}
              <ChevronRight
                className={`h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 ${launched ? 'animate-pulse' : ''}`}
                strokeWidth={1.5}
              />
            </button>
          </div>

          {/* bottom right: system details */}
          <div className="absolute bottom-8 right-6 hidden flex-col gap-2.5 md:bottom-12 md:right-10 md:flex">
            <StatusItem icon={Signal} label="System" value="Online" pulse />
            <StatusItem icon={Gauge} label="Engines" value={launched ? 'Burn' : 'Idle'} pulse={launched} />
            <StatusItem icon={Satellite} label="Nav" value="6 worlds locked" />
            <div className="mt-1 flex items-center gap-2.5">
              <Radar className="h-3.5 w-3.5 animate-spin text-cyan-200/70" strokeWidth={1.5} style={{ animationDuration: '4s' }} />
              <span className="text-[10px] uppercase tracking-[0.18em] text-white/40">Destination radar active</span>
            </div>
          </div>

          {/* side navigation indicators */}
          <div className="absolute left-6 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex">
            <span className="h-10 w-px bg-gradient-to-b from-transparent to-cyan-200/40" />
            <Navigation className="h-3 w-3 text-cyan-200/60" strokeWidth={1.5} />
            <span className="text-[9px] uppercase tracking-[0.3em] text-white/30 [writing-mode:vertical-rl]">
              Deep field
            </span>
            <span className="h-10 w-px bg-gradient-to-t from-transparent to-cyan-200/40" />
          </div>
        </>
      )}

      {systemMode && (
        <>
          {/* hover title near cursor */}
          {hover && (
            <div
              className="absolute left-1/2 top-16 -translate-x-1/2 text-center md:top-20"
            >
              <p className="text-lg font-light uppercase tracking-[0.4em] text-white md:text-2xl">
                {hover.title}
              </p>
              <p className="mt-2 text-[9px] uppercase tracking-[0.3em] text-white/40">
                {hover.kind === 'about' ? 'The designer' : 'Design project'}
              </p>
            </div>
          )}

          {/* bottom centre: instruction */}
          <p className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] uppercase tracking-[0.35em] text-white/40 md:bottom-12">
            Select a planet to explore
          </p>
        </>
      )}

      {/* frame corners */}
      <div className="absolute left-3 top-3"><Corner /></div>
      <div className="absolute right-3 top-3 rotate-90"><Corner /></div>
      <div className="absolute bottom-3 right-3 rotate-180"><Corner /></div>
      <div className="absolute bottom-3 left-3 -rotate-90"><Corner /></div>
    </div>
  );
}
