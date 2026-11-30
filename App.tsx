import { Suspense, useCallback, useState } from 'react';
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
  | { name: 'planet-entry'; id: string }
  | { name: 'case-study'; id: string }
  | { name: 'about' }
  | { name: 'contact' };

export default function App() {
  const [launched, setLaunched] = useState(false);
  const [screen, setScreen] = useState<Screen>({ name: 'landing' });
  const [hover, setHover] = useState<HoverInfo | null>(null);

  const mode = screen.name === 'landing' ? 'landing' : 'system';
  const inUniverse = screen.name === 'landing' || screen.name === 'system';

  const goSystem = useCallback(() => setScreen({ name: 'system' }), []);

  const selectPlanet = useCallback((id: string) => {
    setScreen(id === 'about' ? { name: 'about' } : { name: 'planet-entry', id });
  }, []);

  const openCase = useCallback((id: string) => setScreen({ name: 'case-study', id }), []);

  const caseNav = (id: string) => {
    const i = projectIndex(id);
    return {
      prevName: i > 0 ? PROJECTS[i - 1].name : null,
      nextName: i < PROJECTS.length - 1 ? PROJECTS[i + 1].name : null,
      onPrev: () => i > 0 && openCase(PROJECTS[i - 1].id),
      onNext: () => i < PROJECTS.length - 1 && openCase(PROJECTS[i + 1].id),
    };
  };

  const selected = 'id' in screen ? getPlanet(screen.id) : undefined;

  const launch = () => {
    setLaunched(true);
    // let the ship start moving before the camera glides into the system
    setTimeout(() => setScreen({ name: 'system' }), 600);
  };

  return (
    <div className="fixed inset-0 overflow-hidden bg-[#05030e] text-white">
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

      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(3,1,10,0.75)_100%)] transition-opacity duration-700" />

      {inUniverse && (
        <Hud
          launched={launched}
          onLaunch={launch}
          systemMode={screen.name === 'system'}
          hover={hover}
          onNavigate={(dest) => setScreen(dest === 'about' ? { name: 'about' } : { name: 'contact' })}
        />
      )}

      <div key={screen.name} className="animate-in">
        {screen.name === 'planet-entry' && selected && (
          <PlanetEntry
            planetName={selected.name}
            category={selected.category}
            description={selected.description}
            color={selected.color}
            accent={selected.accent}
            onBack={goSystem}
            onEnter={() => openCase(selected.id)}
          />
        )}

        {screen.name === 'case-study' && selected && (
          <CaseStudy
            planetName={selected.name}
            category={selected.category}
            accent={selected.accent}
            nav={caseNav(selected.id)}
            onBack={goSystem}
          />
        )}

        {screen.name === 'about' && <About onBack={goSystem} />}

        {screen.name === 'contact' && <Contact onBack={goSystem} />}
      </div>
    </div>
  );
}
