import { MutableRefObject, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, BackSide, DoubleSide, Group, Mesh, PointLight } from 'three';
import { PlanetInfo, HoverInfo, PROJECTS, SYSTEM_ARRIVAL_SPAN } from '@/data/portfolio';
import { makePlanetTextures, SurfaceStyle } from './planetTexture';

// Shared, per-frame state written by <Scene> and read here (a ref, so no re-renders).
//   progress: 0 on Screen 1 → 1 once the camera has settled on Screen 2
//   spin:     the rotation angle of the whole solar system, starting at 0 on launch
export type FlightState = { progress: number; spin: number };

type PlanetProps = {
  info: PlanetInfo;
  systemMode: boolean;
  flight: MutableRefObject<FlightState>;
  onHover: (info: HoverInfo | null) => void;
  onSelect: (id: string) => void;
};

function Planet({ info, systemMode, flight, onHover, onSelect }: PlanetProps) {
  const group = useRef<Group>(null);
  const mesh = useRef<Mesh>(null);
  const light = useRef<PointLight>(null);
  const hoverRef = useRef(false);
  const scaleTarget = useRef(1);
  const L = info.landing;

  const seed = useMemo(() => {
    let h = 0;
    for (let i = 0; i < info.id.length; i++) h = (h * 31 + info.id.charCodeAt(i)) >>> 0;
    return h % 1000;
  }, [info.id]);

  const { map, bump } = useMemo(
    () =>
      makePlanetTextures({
        base: info.color,
        accent: info.accent,
        style: info.style,
        seed,
        craters: info.style === 'rocky' ? 24 : 0,
      }),
    [info, seed]
  );

  const ringMesh = useRef<Mesh>(null);

  const setHover = (on: boolean) => {
    hoverRef.current = on;
    document.body.style.cursor = on ? 'pointer' : 'auto';
    if (systemMode) {
      onHover(on ? { title: info.name, kind: info.kind, x: 0, y: 0 } : null);
    }
  };

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      // Screen 1 position (unchanged)
      const lx = L.position[0] + Math.sin(t * L.speed + L.orbit * 100) * L.orbit * 60;
      const ly = L.position[1] + Math.sin(t * L.speed * 0.7) * L.wobble * 0.3;
      const lz = L.position[2] + Math.cos(t * L.speed) * L.orbit * 40;

      // How far this planet has travelled from Screen 1 into its orbit (0..1, eased).
      // Planets leave one after another (info.system.arrival) so they never collide in flight.
      const k = Math.min(
        1,
        Math.max(0, (flight.current.progress - (info.system.arrival ?? 0)) / (1 - SYSTEM_ARRIVAL_SPAN))
      );
      const b = k * k * (3 - 2 * k);

      if (b <= 0) {
        group.current.position.set(lx, ly, lz);
      } else {
        // Screen 2 position: the whole system rotates as one rigid body (flight.spin),
        // so the spacing between planets never changes while it turns.
        const a = flight.current.spin + info.system.angle;
        const sx = Math.cos(a) * info.system.orbitRadius;
        const sz = info.system.starZ + Math.sin(a) * info.system.orbitRadius;
        const sy = info.system.height + Math.sin(t * info.system.speed * 2.1) * 1.5;
        group.current.position.set(lx + (sx - lx) * b, ly + (sy - ly) * b, lz + (sz - lz) * b);
      }
    }
    if (mesh.current) {
      mesh.current.rotation.y += delta * L.rotation;
      const target = hoverRef.current ? 1.06 : 1;
      scaleTarget.current += (target - scaleTarget.current) * Math.min(1, delta * 5);
      mesh.current.scale.setScalar(scaleTarget.current);
    }
    if (ringMesh.current) {
      ringMesh.current.rotation.z += delta * 0.02;
    }
    if (light.current) {
      light.current.intensity = (hoverRef.current && systemMode ? 10 : 4) * (info.radius / 5);
    }
  });

  return (
    <group ref={group} position={info.landing.position}>
      <mesh
        ref={mesh}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHover(true);
        }}
        onPointerOut={() => setHover(false)}
        onClick={(e) => {
          e.stopPropagation();
          if (systemMode) onSelect(info.id);
        }}
      >
        <sphereGeometry args={[info.radius, 96, 64]} />
        <meshStandardMaterial
          map={map}
          bumpMap={bump}
          bumpScale={info.style === 'rocky' ? 0.9 : 0.35}
          roughness={0.82}
          metalness={0.12}
        />
      </mesh>

      {/* thin soft atmospheric rim */}
      <mesh scale={1.06}>
        <sphereGeometry args={[info.radius, 48, 32]} />
        <meshBasicMaterial
          color={info.accent}
          transparent
          opacity={0.1}
          side={BackSide}
          blending={AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {info.hasRing && (
        <mesh ref={ringMesh} rotation={[Math.PI / 2.35, 0, 0.25]}>
          <ringGeometry args={[info.radius * 1.45, info.radius * 2.1, 96, 1]} />
          <meshBasicMaterial
            color={info.accent}
            transparent
            opacity={0.28}
            side={DoubleSide}
            depthWrite={false}
            blending={AdditiveBlending}
          />
        </mesh>
      )}

      {info.hasMoon && (
        <mesh position={[info.radius * 2.4, info.radius * 0.7, 0]} scale={0.22}>
          <sphereGeometry args={[info.radius, 32, 24]} />
          <meshStandardMaterial color="#9a9ab0" roughness={0.95} />
        </mesh>
      )}

      <pointLight ref={light} position={[0, 0, info.radius * 3]} intensity={4} distance={info.radius * 8} color={info.accent} />
    </group>
  );
}

type PlanetsProps = {
  systemMode: boolean;
  flight: MutableRefObject<FlightState>;
  planets: PlanetInfo[];
  onHover: (info: HoverInfo | null) => void;
  onSelect: (id: string) => void;
};

export function Planets({ systemMode, flight, planets, onHover, onSelect }: PlanetsProps) {
  return (
    <group>
      {planets.map((info) => (
        <Planet
          key={info.id}
          info={info}
          systemMode={systemMode}
          flight={flight}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}
    </group>
  );
}
