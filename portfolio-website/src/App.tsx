import { Component, Suspense, useCallback, useState, type ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { Scene } from '@/three/Scene';
import { Hud } from '@/components/Hud';
import { PlanetEntry } from '@/components/PlanetEntry';
import { CaseStudy } from '@/components/CaseStudy';
import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { getPlanet, projectIndex, PROJECTS, HoverInfo } from '@/data/portfolio';

type Screen =
  | { name: 'landing' }
  | { name: 'system' }
  | { name: 'work' }
  | { name: 'planet-entry'; id: string }
  | { name: 'case-study'; id: string }
  | { name: 'about' }
  | { name: 'contact' };

// A missing GPU must never prevent the HTML portfolio from rendering.
class SceneBoundary extends Component<{ children: ReactNode; onUnavailable: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch() { this.props.onUnavailable(); }
  render() { return this.state.failed ? null : this.props.children; }
}

function supportsMotionScene() {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

export default function App() {
  const [launched, setLaunched] = useState(false);
  const [sceneAvailable, setSceneAvailable] = useState(supportsMotionScene);
  const [returnToWork, setReturnToWork] = useState(false);
  const [screen, setScreen] = useState<Screen>({ name: 'landing' });
  const [hover, setHover] = useState<HoverInfo | null>(null);

  const mode = screen.name === 'landing' ? 'landing' : 'system';
  const inUniverse = screen.name === 'landing' || screen.name === 'system';

  const goSystem = useCallback(() => setScreen({ name: returnToWork || !sceneAvailable ? 'work' : 'system' }), [returnToWork, sceneAvailable]);
  const browseWork = useCallback(() => {
    setReturnToWork(true);
    setScreen({ name: 'work' });
  }, []);
  const sceneFailed = useCallback(() => setSceneAvailable(false), []);

  const selectPlanet = useCallback((id: string) => {
    setScreen(id === 'about' ? { name: 'about' } : { name: 'planet-entry', id });
  }, []);

  const openCase = useCallback((id: string) => setScreen({ name: 'case-study', id }), []);

  const caseNav = (id: string) => {
    const i = projectIndex(id);
    return {
      prevName: i > 0 ? PROJECTS[i - 1].title : null,
      nextName: i < PROJECTS.length - 1 ? PROJECTS[i + 1].title : null,
      onPrev: () => i > 0 && openCase(PROJECTS[i - 1].id),
      onNext: () => i < PROJECTS.length - 1 && openCase(PROJECTS[i + 1].id),
    };
  };

  const selected = 'id' in screen ? getPlanet(screen.id) : undefined;
  const project = PROJECTS.find(({ id }) => id === selected?.id);

  const launch = () => {
    if (!sceneAvailable) { browseWork(); return; }
    setReturnToWork(false);
    setLaunched(true);
    // let the ship start moving before the camera glides into the system
    setTimeout(() => setScreen((current) => current.name === 'landing' ? { name: 'system' } : current), 600);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#05030e] text-white">
      <div aria-hidden="true" className="portfolio-starfield absolute inset-0" />
      {sceneAvailable && <SceneBoundary onUnavailable={sceneFailed}>
      <Canvas
        camera={{ position: [0, 0.5, 8], fov: 50, near: 0.1, far: 400 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
        className="!absolute inset-0"
      >
        <color attach="background" args={['#05030e']} />
        <Suspense fallback={null}>
          <Scene
            mode={mode}
            planets={[...PROJECTS]}
            onHover={setHover}
            onSelect={selectPlanet}
          />
        </Suspense>
      </Canvas>
      </SceneBoundary>}

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,1,10,0.75)_100%)] transition-opacity duration-700" />

      {inUniverse && (
        <Hud
          launched={launched}
          onLaunch={launch}
          onBrowse={browseWork}
          sceneAvailable={sceneAvailable}
          systemMode={screen.name === 'system'}
          hover={hover}
          onNavigate={(dest) => setScreen(dest === 'about' ? { name: 'about' } : { name: 'contact' })}
        />
      )}

      {(screen.name === 'work' || (screen.name === 'system' && !sceneAvailable)) && (
        <main className="absolute inset-0 z-20 overflow-y-auto bg-[#05030e]/95">
          <div className="mx-auto max-w-5xl px-6 py-8 md:px-12 md:py-14">
            <header className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-6">
              <button onClick={() => { setLaunched(false); setScreen({ name: 'landing' }); }} className="text-xs uppercase tracking-[0.2em] text-white/80 hover:text-white">Pranjali Dimri</button>
              <nav aria-label="Portfolio navigation" className="flex gap-6 text-sm">
                <button onClick={() => setScreen({ name: 'about' })} className="text-white/80 hover:text-white">About &amp; experience</button>
                {sceneAvailable && <button onClick={() => { setReturnToWork(false); setLaunched(true); setScreen({ name: 'system' }); }} className="text-white/80 hover:text-white">Explore in 3D</button>}
              </nav>
            </header>
            <p className="mt-12 text-xs uppercase tracking-[0.25em] text-[#ff9d5c]">A Universe of Ideas</p>
            <h1 className="mt-3 text-5xl font-light tracking-tight md:text-7xl">Selected work.</h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70">Brand identities, digital experiences and visual storytelling.</p>
            <div className="mt-10 divide-y divide-white/15 border-y border-white/15">
              {PROJECTS.map((p) => (
                <button key={p.id} onClick={() => { setReturnToWork(true); openCase(p.id); }} className="group flex w-full items-center gap-4 py-6 text-left transition-colors hover:bg-white/5 md:gap-8">
                  <span aria-hidden="true" className="work-planet h-12 w-12 shrink-0 rounded-full md:h-16 md:w-16" style={{ background: `radial-gradient(circle at 30% 25%, ${p.accent}, ${p.color} 55%, #080615 100%)` }} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-2xl font-light md:text-4xl">{p.title}</span>
                    <span className="mt-2 block text-sm text-white/65">{p.category}</span>
                  </span>
                  <span aria-hidden="true" className="pr-2 text-2xl text-[#ff9d5c] transition-transform group-hover:translate-x-1">↗</span>
                </button>
              ))}
            </div>
            <button onClick={() => setScreen({ name: 'about' })} className="mt-8 text-sm text-white/80 underline underline-offset-4">About me &amp; professional experience</button>
          </div>
        </main>
      )}
      {!inUniverse && screen.name !== 'work' && <div key={screen.name} className="absolute inset-0 animate-in">
        {screen.name === 'planet-entry' && project && (
          <PlanetEntry
            planetName={project.title}
            category={project.category}
            description={project.description}
            color={project.color}
            accent={project.accent}
            onBack={goSystem}
            onEnter={() => openCase(project.id)}
          />
        )}

        {screen.name === 'case-study' && project && (
          <CaseStudy key={project.id} project={project} nav={caseNav(project.id)} onBack={goSystem} />
        )}

        {screen.name === 'about' && <About onBack={goSystem} />}

        {screen.name === 'contact' && <Contact onBack={goSystem} />}
      </div>}
    </div>
  );
}
