import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { AdditiveBlending, DoubleSide, Group, Mesh, PointLight } from 'three';

export function Spaceship({ launched }: { launched: boolean }) {
  const group = useRef<Group>(null);
  const thrusterLeft = useRef<Mesh>(null);
  const thrusterRight = useRef<Mesh>(null);
  const engineLight = useRef<PointLight>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    if (group.current) {
      // gentle floating
      group.current.position.y = -2.2 + Math.sin(t * 0.8) * 0.15;
      group.current.rotation.z = Math.sin(t * 0.5) * 0.03;
      group.current.rotation.x = Math.sin(t * 0.35) * 0.02 + (launched ? -0.04 : 0);

      // slow forward push after launch
      if (launched) {
        group.current.position.z -= delta * 0.5;
      }
    }

    // pulsing engine exhaust
    const pulse = 1 + Math.sin(t * 6) * 0.18 + (launched ? 0.45 : 0);
    thrusterLeft.current?.scale.set(1, 1, pulse);
    thrusterRight.current?.scale.set(1, 1, pulse);
    if (engineLight.current) {
      engineLight.current.intensity = 20 + Math.sin(t * 6) * 6 + (launched ? 25 : 0);
    }
  });

  return (
    <group ref={group} position={[0, -2.2, 6]} rotation={[0, 0, 0]}>
      {/* main hull */}
      <mesh position={[0, 0, 0]}>
        <capsuleGeometry args={[0.55, 2.4, 8, 24]} />
        <meshStandardMaterial color="#1c1f2e" roughness={0.35} metalness={0.85} />
      </mesh>

      {/* cockpit hump */}
      <mesh position={[0, 0.4, -0.6]} scale={[0.75, 0.4, 1.2]}>
        <sphereGeometry args={[0.6, 24, 16]} />
        <meshStandardMaterial color="#0e1220" roughness={0.15} metalness={0.95} />
      </mesh>

      {/* wings */}
      <mesh position={[-1.35, -0.05, 0.3]} rotation={[0, 0, 0.35]}>
        <boxGeometry args={[1.8, 0.09, 1.3]} />
        <meshStandardMaterial color="#262b3f" roughness={0.4} metalness={0.8} />
      </mesh>
      <mesh position={[1.35, -0.05, 0.3]} rotation={[0, 0, -0.35]}>
        <boxGeometry args={[1.8, 0.09, 1.3]} />
        <meshStandardMaterial color="#262b3f" roughness={0.4} metalness={0.8} />
      </mesh>

      {/* wing tip lights */}
      <mesh position={[-2.2, 0.1, 0.3]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color="#ff3d6e" />
      </mesh>
      <mesh position={[2.2, 0.1, 0.3]}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color="#4fe8ff" />
      </mesh>

      {/* engine nozzles */}
      <mesh ref={thrusterLeft} position={[-0.45, -0.05, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.22, 1.4, 16, 1, true]} />
        <meshBasicMaterial color="#6fd8ff" transparent opacity={0.85} blending={AdditiveBlending} side={DoubleSide} />
      </mesh>
      <mesh ref={thrusterRight} position={[0.45, -0.05, 1.5]} rotation={[Math.PI / 2, 0, 0]}>
        <coneGeometry args={[0.22, 1.4, 16, 1, true]} />
        <meshBasicMaterial color="#6fd8ff" transparent opacity={0.85} blending={AdditiveBlending} side={DoubleSide} />
      </mesh>

      {/* engine glow */}
      <pointLight ref={engineLight} position={[0, 0, 2.2]} color="#59c9ff" distance={12} intensity={20} />

      {/* hull accent strips */}
      <mesh position={[0, -0.28, 0.4]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.56, 0.02, 8, 40]} />
        <meshBasicMaterial color="#ff9d5c" />
      </mesh>
      <mesh position={[0, 0.05, -1.1]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.015, 8, 40]} />
        <meshBasicMaterial color="#b98cff" />
      </mesh>
    </group>
  );
}
