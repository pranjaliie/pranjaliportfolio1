import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Mesh, Points, PointsMaterial, AdditiveBlending, BufferGeometry, BufferAttribute } from 'three';

function makeParticles(count: number, spread: number, size: number, color: string, opacity: number): Points {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * spread;
    positions[i * 3 + 1] = (Math.random() - 0.5) * spread * 0.6;
    positions[i * 3 + 2] = -Math.random() * spread * 2;
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(positions, 3));
  return new Points(
    geometry,
    new PointsMaterial({
      color,
      size,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: AdditiveBlending,
      sizeAttenuation: true,
    })
  );
}

export function ShootingStar() {
  const mesh = useRef<Mesh>(null);
  const dust = useMemo(() => makeParticles(120, 30, 0.14, '#8fb4ff', 0.5), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (!mesh.current) return;
    const cycle = (t % 14) / 14;
    mesh.current.position.set(60 - cycle * 140, 30 - cycle * 50, -140);
    mesh.current.visible = cycle < 0.3;
  });

  return (
    <group>
      <primitive object={dust} />
      <mesh ref={mesh} rotation={[0, 0, -0.6]}>
        <capsuleGeometry args={[0.06, 5, 4, 8]} />
        <meshBasicMaterial color="#cfe4ff" transparent opacity={0.8} blending={AdditiveBlending} />
      </mesh>
    </group>
  );
}
