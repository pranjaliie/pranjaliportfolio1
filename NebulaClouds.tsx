import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, CanvasTexture, Group } from 'three';

type CloudSpec = {
  position: [number, number, number];
  scale: number;
  color: string;
  drift: number;
  opacity: number;
  tex: CanvasTexture;
};

function makeCloudTexture(hue: number): HTMLCanvasElement {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, `hsla(${hue}, 80%, 70%, 0.85)`);
  gradient.addColorStop(0.35, `hsla(${hue + 12}, 70%, 55%, 0.4)`);
  gradient.addColorStop(1, 'hsla(0, 0%, 0%, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  return canvas;
}

function Cloud({ spec, texture }: { spec: CloudSpec; texture: CanvasTexture }) {
  const ref = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!ref.current) return;
    ref.current.position.y = spec.position[1] + Math.sin(t * spec.drift) * 1.6;
    ref.current.rotation.z = Math.sin(t * spec.drift * 0.4) * 0.08;
  });

  return (
    <group ref={ref} position={spec.position} scale={spec.scale}>
      <sprite>
        <spriteMaterial
          map={texture}
          color={spec.color}
          transparent
          opacity={spec.opacity}
          depthWrite={false}
          blending={AdditiveBlending}
        />
      </sprite>
    </group>
  );
}

export function NebulaClouds() {
  const textures = useMemo(
    () => ({
      violet: new CanvasTexture(makeCloudTexture(268)),
      blue: new CanvasTexture(makeCloudTexture(210)),
      orange: new CanvasTexture(makeCloudTexture(24)),
      pink: new CanvasTexture(makeCloudTexture(320)),
    }),
    []
  );

  const clouds = useMemo<CloudSpec[]>(
    () => [

      { position: [-42, 10, -120], scale: 90, color: '#7a3cff', drift: 0.05, opacity: 0.34, tex: textures.violet },
      { position: [48, -14, -150], scale: 110, color: '#1f5dff', drift: 0.04, opacity: 0.3, tex: textures.blue },
      { position: [10, 26, -90], scale: 70, color: '#ff6a2a', drift: 0.06, opacity: 0.24, tex: textures.orange },
      { position: [-70, -22, -170], scale: 120, color: '#ff3d9a', drift: 0.03, opacity: 0.22, tex: textures.pink },
      { position: [80, 20, -200], scale: 130, color: '#4a2bff', drift: 0.035, opacity: 0.26, tex: textures.violet },
      { position: [0, -8, -60], scale: 55, color: '#2f8bff', drift: 0.05, opacity: 0.18, tex: textures.blue },
    ],
    [textures]
  );

  return (
    <group>
      {clouds.map((spec, i) => (
        <Cloud key={i} spec={spec} texture={spec.tex} />
      ))}
    </group>
  );
}
