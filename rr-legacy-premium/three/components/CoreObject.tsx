'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Ring } from '@react-three/drei';
import * as THREE from 'three';

export function CoreObject() {
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const ring3Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Slow rotation of core
    if (coreRef.current) {
      coreRef.current.rotation.y = t * 0.1;
      coreRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }

    // Rings rotate on different axes
    if (ring1Ref.current) {
      ring1Ref.current.rotation.x = t * 0.3;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.y = t * 0.2;
    }
    if (ring3Ref.current) {
      ring3Ref.current.rotation.z = t * 0.15;
    }
  });

  return (
    <group>
      {/* Central Core Sphere */}
      <Sphere ref={coreRef} args={[1, 64, 64]} scale={1.2}>
        <MeshDistortMaterial
          color="#0F131A"
          attach="material"
          distort={0.3}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          emissive="#A67C38"
          emissiveIntensity={0.3}
        />
      </Sphere>

      {/* Ring 1 - Outer */}
      <Ring
        ref={ring1Ref}
        args={[2.2, 2.3, 64]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshStandardMaterial
          color="#A67C38"
          emissive="#A67C38"
          emissiveIntensity={0.5}
          transparent
          opacity={0.6}
          side={THREE.DoubleSide}
        />
      </Ring>

      {/* Ring 2 - Middle */}
      <Ring
        ref={ring2Ref}
        args={[1.8, 1.85, 64]}
        rotation={[0, Math.PI / 4, 0]}
      >
        <meshStandardMaterial
          color="#2F80ED"
          emissive="#2F80ED"
          emissiveIntensity={0.4}
          transparent
          opacity={0.5}
          side={THREE.DoubleSide}
        />
      </Ring>

      {/* Ring 3 - Inner */}
      <Ring
        ref={ring3Ref}
        args={[1.4, 1.45, 64]}
        rotation={[Math.PI / 3, 0, Math.PI / 6]}
      >
        <meshStandardMaterial
          color="#0D8C6D"
          emissive="#0D8C6D"
          emissiveIntensity={0.3}
          transparent
          opacity={0.4}
          side={THREE.DoubleSide}
        />
      </Ring>

      {/* Ambient Point Light */}
      <pointLight
        position={[0, 0, 0]}
        intensity={1}
        color="#A67C38"
        distance={10}
      />
    </group>
  );
}
