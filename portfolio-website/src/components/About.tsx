import { ArrowLeft, Download } from 'lucide-react';

type Props = { onBack: () => void };

const INTRODUCTION =
  'I am Pranjali Dimri, a third-year B.Des Interaction Design student with a strong foundation in UI/UX design, branding, visual identity, and marketing. I enjoy creating thoughtful design solutions that combine research, creativity, and functionality. My approach goes beyond aesthetics, focusing on meaningful user experiences, clear visual communication, and attention to detail. I am constantly exploring new ideas, learning new tools, and developing my design practice through academic and professional projects.';

const EDUCATION = [
  {
    title: 'Bachelor of Design — Interaction Design',
    detail: 'Guru Gobind Singh Indraprastha University · 2024 – 2028',
  },
  {
    title: 'Senior Secondary — Commerce with Fine Arts',
    detail: 'Fr Agnel School, Vaishali',
  },
];

const SKILL_GROUPS = [
  {
    label: 'Design Tools',
    skills: ['Adobe Illustrator', 'Adobe Photoshop', 'Adobe After Effects', 'Adobe Lightroom', 'Figma'],
  },
  {
    label: 'AI Tools',
    skills: ['ChatGPT', 'Claude', 'Google Gemini', 'Google Stitch', 'Grok AI'],
  },
];

const EXPERIENCE = [
  {
    title: 'Graphic Design Intern',
    detail: 'Communique India · June 2026 – August 2026',
    points: [
      'Contributed to design campaigns for brands including CeraVe, Meta, Kia, Garnier, Lakmé, and Pine Labs.',
      'Designed UI screens and stickers for CeraVe and assisted with carousel designs and presentation decks for Meta.',
      'Created mockups, pop-up designs, stickers, and social media assets across various brand campaigns.',
      'Collaborated with the design team while following brand guidelines and campaign requirements.',
    ],
  },
];

export function About({ onBack }: Props) {
  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#05030e]">
      <div className="mx-auto max-w-5xl px-6 py-12 md:px-10 md:py-16">
        <button
          onClick={onBack}
          className="group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-white/50 transition-colors hover:text-cyan-200"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" strokeWidth={1.5} />
          Back to solar system
        </button>

        <h1 className="mt-12 text-5xl font-light uppercase tracking-tight text-white md:text-7xl">
          <span className="bg-gradient-to-r from-white via-[#d8ccff] to-[#8fb4ff] bg-clip-text text-transparent">About</span>{' '}
          <span className="italic text-[#ff9d5c]">Me</span>
        </h1>

        <div className="mt-14 grid gap-12 md:grid-cols-[320px_1fr] md:gap-16">
          <div className="mx-auto w-full max-w-sm md:mx-0 md:max-w-none">
            <div className="aspect-[3/4] w-full overflow-hidden border border-white/10 bg-white/[0.03]">
              <img
                src={`${import.meta.env.BASE_URL}pranjali-portrait.jpg`}
                alt="Portrait of Pranjali Dimri"
                width={960}
                height={1280}
                decoding="async"
                className="h-full w-full object-cover object-center"
              />
            </div>
            <button className="group mt-6 inline-flex w-full items-center justify-center gap-3 border border-white/25 bg-white/[0.04] px-8 py-4 text-[11px] uppercase tracking-[0.32em] text-white transition-all duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/10">
              Resume
              <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="space-y-14">
            <section>
              <h2 className="text-[11px] uppercase tracking-[0.35em] text-cyan-100/80">Introduction</h2>
              <p className="mt-4 max-w-2xl text-sm font-light leading-relaxed tracking-wide text-white/60 md:text-base">
                {INTRODUCTION}
              </p>
            </section>

            <section>
              <h2 className="text-[11px] uppercase tracking-[0.35em] text-cyan-100/80">Education</h2>
              <ul className="mt-4 space-y-5">
                {EDUCATION.map((e, i) => (
                  <li key={i} className="border-l border-white/10 pl-4">
                    <p className="text-sm text-white/85">{e.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/40">{e.detail}</p>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-[11px] uppercase tracking-[0.35em] text-cyan-100/80">Skills</h2>
              <div className="mt-4 space-y-6">
                {SKILL_GROUPS.map((group) => (
                  <div key={group.label}>
                    <p className="text-xs uppercase tracking-[0.15em] text-white/40">{group.label}</p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {group.skills.map((s) => (
                        <span key={s} className="border border-white/15 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-white/60">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-[11px] uppercase tracking-[0.35em] text-cyan-100/80">Experience</h2>
              <ul className="mt-4 space-y-8">
                {EXPERIENCE.map((e, i) => (
                  <li key={i} className="border-l border-white/10 pl-4">
                    <p className="text-sm text-white/85">{e.title}</p>
                    <p className="mt-1 text-xs uppercase tracking-[0.15em] text-white/40">{e.detail}</p>
                    <ul className="mt-4 space-y-2.5">
                      {e.points.map((point, j) => (
                        <li key={j} className="flex gap-3 text-sm font-light leading-relaxed text-white/55">
                          <span aria-hidden="true" className="mt-[0.8em] h-px w-3 shrink-0 bg-white/30" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
