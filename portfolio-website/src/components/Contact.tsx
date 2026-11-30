import { ArrowLeft, Mail, Linkedin, Globe, ChevronRight } from 'lucide-react';

type Props = { onBack: () => void };

export function Contact({ onBack }: Props) {
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#05030e]/92 backdrop-blur-md">
      <div className="mx-auto flex min-h-full max-w-3xl flex-col px-6 py-12 md:px-10 md:py-16">
        <button
          onClick={onBack}
          className="group inline-flex w-fit items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-cyan-200"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
          Back to solar system
        </button>

        <h1 className="mt-12 text-5xl font-light uppercase tracking-tight text-white md:text-7xl">
          <span className="bg-gradient-to-r from-white via-[#d8ccff] to-[#8fb4ff] bg-clip-text text-transparent">Con</span>
          <span className="italic text-[#ff9d5c]">tact</span>
        </h1>
        <p className="mt-4 max-w-md text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
          Placeholder line — invite visitors to get in touch about collaborations, projects or conversations.
        </p>

        <div className="mt-14 space-y-4">
          {[
            { icon: Mail, label: 'Email', value: 'hello@example.com' },
            { icon: Linkedin, label: 'LinkedIn', value: 'linkedin.com/in/placeholder' },
            { icon: Globe, label: 'Behance', value: 'behance.net/placeholder' },
          ].map((row, i) => (
            <a
              key={i}
              href="#"
              onClick={(e) => e.preventDefault()}
              className="group flex items-center justify-between border border-white/10 bg-white/[0.03] px-6 py-5 transition-colors hover:border-cyan-200/40 hover:bg-cyan-300/[0.06]"
            >
              <span className="flex items-center gap-4">
                <row.icon className="h-4 w-4 text-cyan-200/70" strokeWidth={1.5} />
                <span className="text-[10px] uppercase tracking-[0.3em] text-white/40">{row.label}</span>
              </span>
              <span className="flex items-center gap-3 text-sm text-white/80">
                {row.value}
                <ChevronRight className="h-3.5 w-3.5 text-white/30 transition-transform group-hover:translate-x-1" strokeWidth={1.5} />
              </span>
            </a>
          ))}
        </div>

        <button className="group mt-12 inline-flex w-fit items-center gap-3 border border-white/25 bg-white/[0.04] px-8 py-4 text-[11px] uppercase tracking-[0.32em] text-white transition-all duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/10 hover:shadow-[0_0_30px_rgba(110,200,255,0.25)]">
          Contact Me
          <ChevronRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}
