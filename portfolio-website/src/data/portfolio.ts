import { SurfaceStyle } from '@/three/planetTexture';

export type PlanetKind = 'about' | 'project';

export type HoverInfo = {
  title: string;
  kind: PlanetKind;
  x: number;
  y: number;
};

export type PlanetInfo = {
  id: string;
  name: string;
  kind: PlanetKind;
  category: string;
  description: string;
  radius: number;
  color: string;
  accent: string;
  style: SurfaceStyle;
  hasRing?: boolean;
  hasMoon?: boolean;
  landing: {
    position: [number, number, number];
    orbit: number;
    wobble: number;
    speed: number;
    rotation: number;
  };
  system: {
    orbitRadius: number;
    angle: number;
    height: number;
    /** frequency of the gentle vertical bob (the orbit itself uses SYSTEM_SPIN) */
    speed: number;
    starZ: number;
    /** when this planet starts gliding into orbit during the launch transition (0..SYSTEM_ARRIVAL_SPAN) */
    arrival?: number;
  };
};

export type CaseStudyMedia = {
  kind: 'image' | 'video';
  file: string;
  width: number;
  height: number;
};

export type ProjectInfo = PlanetInfo & { title: string; media: CaseStudyMedia };

const DESCRIPTION_PLACEHOLDER =
  'This is a placeholder for the project introduction. Replace it with a short description of the project — the brief, your role, and what made it meaningful. The full case study lives one click away.';

const STAR_Z = -60;

// The whole solar system turns as ONE rigid body: every planet shares this angular
// speed (radians per second), so the gaps between planets never change while it
// rotates. The orbit radii / angles / heights below were chosen so that, from the
// Screen 2 camera, no two planets (or their rings and moons) overlap at ANY rotation angle.
export const SYSTEM_SPIN = 0.03;

// Planets glide into their orbits one after another during the launch transition.
// Each planet's `system.arrival` delay must be between 0 and this value.
export const SYSTEM_ARRIVAL_SPAN = 0.16;

// System layout: angles (radians), radii and heights per planet. Planets share one
// rotation speed (SYSTEM_SPIN) and sit in separate orbit lanes so they stay clearly
// apart from the Screen 2 camera, which looks down on the system from about 30°.
export const ABOUT_PLANET: PlanetInfo = {
  id: 'about',
  name: 'ABOUT ME',
  kind: 'about',
  category: 'The designer behind the universe',
  description: DESCRIPTION_PLACEHOLDER,
  radius: 8.5,
  color: '#2a2a44',
  accent: '#8f6cff',
  style: 'rocky',
  hasMoon: true,
  landing: { position: [6, -11, -78], orbit: 0.012, wobble: 1.1, speed: 0.015, rotation: 0.04 },
  system: { orbitRadius: 34, angle: 1.57, height: -3, speed: 0.01, starZ: STAR_Z },
};

export const PROJECTS: ProjectInfo[] = [
  {
    id: 'kepler-9',
    name: 'KEPLER-9',
    kind: 'project',
    title: 'Off the Menu',
    category: 'Brand identity',
    description: 'A visual identity and launch campaign for Papa’s Supper Club.',
    media: { kind: 'image', file: 'off-the-menu.png', width: 1440, height: 15000 },
    radius: 3.4,
    color: '#c4551e',
    accent: '#ff9d5c',
    style: 'rocky',
    hasRing: true,
    landing: { position: [-7, 3, -26], orbit: 0.028, wobble: 0.35, speed: 0.05, rotation: 0.12 },
    system: { orbitRadius: 33, angle: 3.79, height: 2.06, speed: 0.035, starZ: STAR_Z, arrival: 0.04 },
  },
  {
    id: 'vela-minor',
    name: 'VELA MINOR',
    kind: 'project',
    title: 'Easyspace',
    category: 'Web design',
    description: 'The Easyspace website design case study.',
    media: { kind: 'image', file: 'easyspace.jpg', width: 1440, height: 6065 },
    radius: 4.6,
    color: '#223a8f',
    accent: '#4f8dff',
    style: 'banded',
    hasMoon: true,
    landing: { position: [12, -3, -36], orbit: -0.02, wobble: 0.6, speed: 0.035, rotation: 0.08 },
    system: { orbitRadius: 31.25, angle: 6.27, height: 0.79, speed: 0.028, starZ: STAR_Z, arrival: 0.16 },
  },
  {
    id: 'rosa-7',
    name: 'ROSA-7',
    kind: 'project',
    title: 'Tattav',
    category: 'Brand identity',
    description: 'The Tattav branding case study.',
    media: { kind: 'image', file: 'tattav.jpg', width: 1920, height: 14467 },
    radius: 2.4,
    color: '#c22c6e',
    accent: '#ff7ab8',
    style: 'rocky',
    hasRing: true,
    landing: { position: [2, 7, -18], orbit: 0.02, wobble: 0.9, speed: 0.06, rotation: 0.15 },
    system: { orbitRadius: 28.76, angle: 0.98, height: 1.01, speed: 0.045, starZ: STAR_Z, arrival: 0.08 },
  },
  {
    id: 'cygnus-x',
    name: 'CYGNUS X',
    kind: 'project',
    title: 'Packaging Redesign',
    category: 'Packaging design',
    description: 'A case study documenting a packaging redesign.',
    media: { kind: 'image', file: 'packaging-redesign.jpg', width: 1250, height: 3359 },
    radius: 5.8,
    color: '#3d2a70',
    accent: '#8f6cff',
    style: 'banded',
    landing: { position: [-22, 10, -55], orbit: 0.018, wobble: 0.5, speed: 0.025, rotation: 0.06 },
    system: { orbitRadius: 26.27, angle: 4.98, height: -0.46, speed: 0.018, starZ: STAR_Z, arrival: 0 },
  },
  {
    id: 'halcyon',
    name: 'HALCYON',
    kind: 'project',
    title: 'Sol: The Little Star With Magical Music',
    category: 'Animation',
    description: 'An animated short about Sol, a little star.',
    media: { kind: 'video', file: 'sol.mp4', width: 1920, height: 1026 },
    radius: 7.2,
    color: '#0e5f52',
    accent: '#3fe8c4',
    style: 'banded',
    hasRing: true,
    hasMoon: true,
    landing: { position: [26, 11, -65], orbit: -0.015, wobble: 0.8, speed: 0.02, rotation: 0.05 },
    system: { orbitRadius: 23.76, angle: 2.4, height: -1.61, speed: 0.022, starZ: STAR_Z, arrival: 0.12 },
  },
];

export const ALL_PLANETS: PlanetInfo[] = [ABOUT_PLANET, ...PROJECTS];

export function getPlanet(id: string): PlanetInfo | undefined {
  return ALL_PLANETS.find((p) => p.id === id);
}

export function projectIndex(id: string): number {
  return PROJECTS.findIndex((p) => p.id === id);
}
