import { MutableRefObject, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

type StarLayers = {
  near: THREE.Points;
  mid: THREE.Points;
  far: THREE.Points;
  fineNear: THREE.Points;
  fineMid: THREE.Points;
  fineFar: THREE.Points;
};

// Screen 1 stars — unchanged from the original design.
function makeStarLayer(
  count: number,
  radius: number,
  size: number,
  palette: string[]
): THREE.Points {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const color = new THREE.Color();

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * radius * 2;
    positions[i * 3 + 1] = (Math.random() - 0.5) * radius * 1.4;
    positions[i * 3 + 2] = -Math.random() * radius * 2.4 + radius * 0.4;

    color.set(palette[Math.floor(Math.random() * palette.length)]);
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size,
    vertexColors: true,
    transparent: true,
    opacity: 0.9,
    sizeAttenuation: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });

  return new THREE.Points(geometry, material);
}

// Soft round dot with a delicate glow, used instead of the default square point.
function makeStarSprite(): THREE.CanvasTexture {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.18, 'rgba(255,255,255,0.9)');
  g.addColorStop(0.42, 'rgba(255,255,255,0.28)');
  g.addColorStop(0.7, 'rgba(255,255,255,0.06)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// Screen 2 stars: the same star positions and colours as the legacy layer, drawn as tiny
// round points with a fixed size in screen pixels (so a star close to the camera can never
// balloon into a box), and with varied brightness so the sky feels natural.
function makeFineLayer(source: THREE.Points, pixelSize: number, sprite: THREE.Texture): THREE.Points {
  const src = source.geometry as THREE.BufferGeometry;
  const srcColor = src.getAttribute('color') as THREE.BufferAttribute;
  const colors = new Float32Array(srcColor.count * 3);
  for (let i = 0; i < srcColor.count; i++) {
    const brightness = 0.3 + 0.7 * Math.pow(Math.random(), 2.2);
    colors[i * 3] = srcColor.getX(i) * brightness;
    colors[i * 3 + 1] = srcColor.getY(i) * brightness;
    colors[i * 3 + 2] = srcColor.getZ(i) * brightness;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', src.getAttribute('position') as THREE.BufferAttribute);
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const material = new THREE.PointsMaterial({
    size: pixelSize,
    map: sprite,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    sizeAttenuation: false,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    fog: false,
  });

  const points = new THREE.Points(geometry, material);
  points.visible = false;
  return points;
}

const smooth = (x: number) => {
  const k = Math.min(1, Math.max(0, x));
  return k * k * (3 - 2 * k);
};

function TwinkleLayer({
  legacy,
  fine,
  speed,
  axis,
  flight,
}: {
  legacy: THREE.Points;
  fine: THREE.Points;
  speed: number;
  axis: 'x' | 'y';
  flight: MutableRefObject<{ progress: number }>;
}) {
  const group = useRef<THREE.Group>(null);
  const legacyMaterial = legacy.material as THREE.PointsMaterial;
  const fineMaterial = fine.material as THREE.PointsMaterial;

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    // 0 on Screen 1 (original stars), 1 on Screen 2 (small round stars)
    const k = smooth(flight.current.progress);
    const twinkle = 0.65 + Math.sin(t * 0.8 + speed * 20) * 0.2;

    if (group.current) group.current.rotation[axis] = t * speed;

    legacy.visible = k < 1;
    legacyMaterial.opacity = twinkle * (1 - k);

    fine.visible = k > 0;
    fineMaterial.opacity = Math.min(1, twinkle + 0.2) * k;
  });

  return (
    <group ref={group}>
      <primitive object={legacy} />
      <primitive object={fine} />
    </group>
  );
}

export function Starfield({ flight }: { flight: MutableRefObject<{ progress: number }> }) {
  const layers = useMemo<StarLayers>(() => {
    const sprite = makeStarSprite();
    const near = makeStarLayer(900, 60, 0.55, ['#ffffff', '#cfe4ff', '#ffd9b8', '#ffc9e6']);
    const mid = makeStarLayer(1400, 110, 0.4, ['#ffffff', '#a9c7ff', '#ffb37a']);
    const far = makeStarLayer(2200, 180, 0.28, ['#ffffff', '#8fb4ff', '#e0b7ff']);
    return {
      near,
      mid,
      far,
      // sizes are in screen pixels
      fineNear: makeFineLayer(near, 3.4, sprite),
      fineMid: makeFineLayer(mid, 2.6, sprite),
      fineFar: makeFineLayer(far, 1.9, sprite),
    };
  }, []);

  const group = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (group.current) group.current.rotation.z += delta * 0.004;
  });

  return (
    <group ref={group}>
      <TwinkleLayer legacy={layers.near} fine={layers.fineNear} speed={0.01} axis="y" flight={flight} />
      <TwinkleLayer legacy={layers.mid} fine={layers.fineMid} speed={-0.006} axis="x" flight={flight} />
      <TwinkleLayer legacy={layers.far} fine={layers.fineFar} speed={0.003} axis="y" flight={flight} />
    </group>
  );
}
