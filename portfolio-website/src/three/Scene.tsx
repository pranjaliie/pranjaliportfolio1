import { useMemo, useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { Planets, FlightState } from './Planets';
import { Spaceship } from './Spaceship';
import { Starfield } from './Starfield';
import { NebulaClouds } from './NebulaClouds';
import { ShootingStar } from './ShootingStar';
import { HoverInfo, PlanetInfo, SYSTEM_SPIN } from '@/data/portfolio';

const LANDING_POSE = { pos: new THREE.Vector3(0, 1.2, 17), look: new THREE.Vector3(0, 0.4, -24) };

// Screen 2 camera: it looks at the centre of the solar system from 84 units away
// (about 12% closer than before) and from 30° above the orbit plane. From this angle
// the planets' orbits open up into wide ellipses and no two planets overlap at any
// point of the rotation (see the layout in data/portfolio.ts).
const SYSTEM_CENTER = new THREE.Vector3(0, 0, -60);
const SYSTEM_DISTANCE = 84;
const SYSTEM_ELEVATION = THREE.MathUtils.degToRad(30);
const SYSTEM_POSE = {
  pos: new THREE.Vector3(
    0,
    SYSTEM_DISTANCE * Math.sin(SYSTEM_ELEVATION),
    SYSTEM_CENTER.z + SYSTEM_DISTANCE * Math.cos(SYSTEM_ELEVATION)
  ),
  look: SYSTEM_CENTER.clone(),
};

// Launch transition: the camera pushes in towards the system, then rises and settles
// into the Screen 2 view. PUSH_IN is the control point of that curve.
const PUSH_IN = new THREE.Vector3(0, 10, -6);
const TRANSITION_SECONDS = 3.8;
// The ship has left the frame well before this point of the transition, so it can be removed unseen.
const SHIP_REMOVED_AT = 0.4;

const easeInOutSine = (x: number) => -(Math.cos(Math.PI * x) - 1) / 2;
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

type SceneProps = {
  mode: 'landing' | 'system';
  planets: PlanetInfo[];
  onHover: (info: HoverInfo | null) => void;
  onSelect: (id: string) => void;
};

export function Scene({ mode, planets, onHover, onSelect }: SceneProps) {
  const travelRef = useRef<THREE.Group>(null);
  const parallaxRef = useRef<THREE.Group>(null);
  const fogRef = useRef<THREE.Fog>(null);

  // progress: 0 = Screen 1, 1 = Screen 2.  spin: rotation of the whole solar system.
  const flight = useRef<FlightState>({ progress: 0, spin: 0 });
  const [shipInView, setShipInView] = useState(true);

  const { pointer } = useThree();

  const travel = useMemo(() => new THREE.Vector3(), []);
  const smoothed = useMemo(() => new THREE.Vector2(), []);
  const camPos = useMemo(() => new THREE.Vector3(), []);
  const camLook = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);

    // Advance the launch transition and start the system's rotation clock at launch,
    // so every launch plays out the same way.
    const fl = flight.current;
    const target = mode === 'system' ? 1 : 0;
    const step = d / TRANSITION_SECONDS;
    fl.progress =
      fl.progress < target ? Math.min(target, fl.progress + step) : Math.max(target, fl.progress - step);
    if (mode === 'system') fl.spin += d * SYSTEM_SPIN;

    const p = fl.progress;
    const e = easeInOutSine(p);
    const eLook = easeInOutSine(clamp01((p - 0.1) / 0.9));

    // Gentle forward drift only on the landing screen; the solar system holds still.
    travel.z = mode === 'landing' ? 0 : 0;
    if (travelRef.current && mode === 'landing') {
      travelRef.current.position.add(travel);
      if (travelRef.current.position.z > 8) {
        travelRef.current.position.z = 0;
      }
    }

    smoothed.x += (pointer.x - smoothed.x) * Math.min(1, d * 3);
    smoothed.y += (pointer.y - smoothed.y) * Math.min(1, d * 3);

    // Camera flies along a curve: landing pose → push-in → solar-system pose.
    // (At p = 0 this is exactly the original landing pose.)
    const u = 1 - e;
    camPos
      .set(0, 0, 0)
      .addScaledVector(LANDING_POSE.pos, u * u)
      .addScaledVector(PUSH_IN, 2 * u * e)
      .addScaledVector(SYSTEM_POSE.pos, e * e);
    camLook.lerpVectors(LANDING_POSE.look, SYSTEM_POSE.look, eLook);

    // Pointer parallax eases from the landing strength (1) to the system strength (0.4).
    const amp = 1 + (0.4 - 1) * e;

    const cam = state.camera;
    cam.position.set(
      camPos.x + smoothed.x * 0.9 * amp,
      camPos.y + smoothed.y * 0.5 * amp,
      camPos.z
    );
    cam.lookAt(camLook);

    // Fog eases between the landing values (40 → 260) and the system values (120 → 500).
    if (fogRef.current) {
      fogRef.current.near = 40 + (120 - 40) * e;
      fogRef.current.far = 260 + (500 - 260) * e;
    }

    // The ship is only part of Screen 1; remove it once the camera has left it behind.
    if (mode === 'system' && p >= SHIP_REMOVED_AT && shipInView) setShipInView(false);
    else if (mode === 'landing' && !shipInView) setShipInView(true);

    if (parallaxRef.current) {
      parallaxRef.current.position.set(smoothed.x * 1.2, smoothed.y * 0.8, 0);
      parallaxRef.current.rotation.z = -smoothed.x * 0.02;
    }
  });

  return (
    <>
      <ambientLight intensity={0.35} color="#5a4a8a" />
      <directionalLight position={[-14, 10, -8]} intensity={1.4} color="#ff9d5c" />
      <directionalLight position={[10, -6, -14]} intensity={1.1} color="#4f8dff" />
      <pointLight position={[0, 1, 9]} intensity={30} distance={30} color="#7be0ff" />

      <fog ref={fogRef} attach="fog" args={['#0a0618', 40, 260]} />

      <group ref={parallaxRef}>
        <Starfield flight={flight} />
        <NebulaClouds />
        <ShootingStar />
      </group>

      <Planets
        systemMode={mode === 'system'}
        flight={flight}
        planets={planets}
        onHover={onHover}
        onSelect={onSelect}
      />

      {shipInView && <Spaceship launched={false} />}
    </>
  );
}
