import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectInfo } from '@/data/portfolio';

type CaseStudyNav = {
  prevName: string | null;
  nextName: string | null;
  onPrev: () => void;
  onNext: () => void;
};

type Props = {
  project: ProjectInfo;
  nav: CaseStudyNav;
  onBack: () => void;
};

export function CaseStudy({ project, nav, onBack }: Props) {
  const { media, title } = project;
  const src = `${import.meta.env.BASE_URL}case-studies/${media.file}`;

  return (
    <div className="absolute inset-0 z-20 overflow-y-auto bg-[#05030e]">
      <header className="px-4 py-3">
        <button type="button" onClick={onBack} className="inline-flex items-center gap-2 text-sm text-white">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to solar system
        </button>
      </header>

      <main className="m-0 p-0">
        <h1 className="sr-only">{title}</h1>
        {media.kind === 'image' ? (
          <img
            src={src}
            alt={`${title} case study`}
            width={media.width}
            height={media.height}
            className="m-0 block h-auto w-full border-0 p-0"
          />
        ) : (
          <video
            controls
            playsInline
            preload="metadata"
            aria-label={title}
            width={media.width}
            height={media.height}
            className="block h-auto max-h-[80vh] w-full bg-black"
          >
            <source src={src} type="video/mp4" />
            <a href={src}>Download the animation</a>
          </video>
        )}
      </main>

      <nav aria-label="Case studies" className="flex flex-wrap justify-between gap-4 px-4 py-6 text-sm">
        {nav.prevName && (
          <button type="button" onClick={nav.onPrev} className="inline-flex items-center gap-2">
            <ChevronLeft size={16} aria-hidden="true" />
            {nav.prevName}
          </button>
        )}
        {nav.nextName && (
          <button type="button" onClick={nav.onNext} className="ml-auto inline-flex items-center gap-2">
            {nav.nextName}
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        )}
      </nav>
    </div>
  );
}
