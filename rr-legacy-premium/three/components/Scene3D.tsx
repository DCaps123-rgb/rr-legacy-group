'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { CoreObject } from './CoreObject';
import { AmbientParticles } from './AmbientParticles';

export function Scene3D() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        className="w-full h-full"
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        {/* Camera Setup */}
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />

        {/* Lighting */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} color="#F3F5F7" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#2F80ED" />

        {/* 3D Elements */}
        <CoreObject />
        <AmbientParticles />

        {/* Controls - subtle mouse interaction */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableDamping
          dampingFactor={0.05}
          rotateSpeed={0.3}
          minPolarAngle={Math.PI / 3}
          maxPolarAngle={Math.PI / 1.5}
        />
      </Canvas>
    </div>
  );
}
