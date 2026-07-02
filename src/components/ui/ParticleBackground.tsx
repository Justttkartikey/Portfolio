'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Sparkles particles component
function FloatingDust({ count = 150 }) {
  const pointsRef = useRef<THREE.Points>(null);

  // Animate particles rotating and responding to mouse
  useFrame((state) => {
    if (!pointsRef.current) return;
    
    const time = state.clock.getElapsedTime();
    
    // Add subtle mouse parallax influence
    const targetX = state.pointer.x * 0.12;
    const targetY = state.pointer.y * 0.12;
    
    // Smoothly interpolate rotation to simulate drift
    pointsRef.current.rotation.y = THREE.MathUtils.lerp(pointsRef.current.rotation.y, targetX + time * 0.015, 0.05);
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(pointsRef.current.rotation.x, targetY + time * 0.008, 0.05);
  });

  // Generate random positions
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  }

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        color="#C6A15B"
        transparent
        opacity={0.5}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function ParticleBackground() {
  return (
    <div className="w-full h-full min-h-screen relative">
      <Canvas
        camera={{ position: [0, 0, 5.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.2} />
        
        {/* Cinematic lights that match the theme */}
        <directionalLight position={[5, 5, 5]} intensity={1.5} color="#C6A15B" />
        <directionalLight position={[-5, -5, -5]} intensity={0.5} color="#A1A1AA" />
        <pointLight position={[0, 3, 2]} intensity={1} color="#ffffff" />
        <pointLight position={[0, -3, 2]} intensity={0.8} color="#C6A15B" />

        <FloatingDust count={150} />
      </Canvas>
    </div>
  );
}
