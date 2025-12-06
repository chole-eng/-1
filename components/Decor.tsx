import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Instance, Instances } from '@react-three/drei';

// Materials
const GoldMaterial = new THREE.MeshPhysicalMaterial({
  color: "#FFD700",
  metalness: 1,
  roughness: 0.15,
  clearcoat: 1,
  clearcoatRoughness: 0.1,
  envMapIntensity: 1.5,
});

const RedMaterial = new THREE.MeshPhysicalMaterial({
  color: "#880000",
  metalness: 0.6,
  roughness: 0.2,
  clearcoat: 1,
  envMapIntensity: 1,
});

const EmissiveMaterial = new THREE.MeshStandardMaterial({
  color: "#ffddaa",
  emissive: "#ffaa00",
  emissiveIntensity: 3, // Pushes into Bloom threshold
  toneMapped: false,
});

export const Decor: React.FC = () => {
  const starRef = useRef<THREE.Group>(null);
  
  // Calculate ornament positions in a spiral
  const ornaments = useMemo(() => {
    const items: { pos: [number, number, number], type: 'gold' | 'red' }[] = [];
    const count = 45;
    const startHeight = 0.8;
    const endHeight = 4.5;
    const heightRange = endHeight - startHeight;

    for (let i = 0; i < count; i++) {
      const t = i / (count - 1);
      const y = startHeight + t * heightRange;
      
      // Radius tapers as we go up
      // Approximate cone slope: radius approx 2.0 at bottom to 0.2 at top
      const radius = 2.0 * (1 - t) * 0.9 + 0.3; 
      
      // Spiral angle
      const angle = t * Math.PI * 12; // 6 full rotations

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      
      // Alternating colors or random
      const type = Math.random() > 0.3 ? 'gold' : 'red';
      items.push({ pos: [x, y, z], type });
    }
    return items;
  }, []);

  useFrame((state) => {
    if (starRef.current) {
      starRef.current.rotation.y = state.clock.getElapsedTime() * 0.5;
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 2) * 0.05;
      starRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group>
      {/* --- The Star --- */}
      <group position={[0, 5.2, 0]} ref={starRef}>
        <mesh material={EmissiveMaterial}>
          <octahedronGeometry args={[0.3, 0]} />
        </mesh>
        {/* Glow halo around star */}
        <pointLight intensity={5} distance={3} color="#ffaa00" />
      </group>

      {/* --- Ornaments (Instanced for performance, though low count here) --- */}
      <Instances range={100} material={GoldMaterial} geometry={new THREE.SphereGeometry(0.12, 16, 16)}>
        {ornaments.filter(o => o.type === 'gold').map((o, i) => (
          <Instance key={`gold-${i}`} position={o.pos} />
        ))}
      </Instances>

      <Instances range={100} material={RedMaterial} geometry={new THREE.SphereGeometry(0.1, 16, 16)}>
        {ornaments.filter(o => o.type === 'red').map((o, i) => (
          <Instance key={`red-${i}`} position={o.pos} />
        ))}
      </Instances>

      {/* --- Fairy Lights --- */}
      {/* A simple helix of glowing dots */}
      {Array.from({ length: 80 }).map((_, i) => {
        const t = i / 80;
        const y = 0.5 + t * 4.2;
        const r = 2.2 * (1 - t) + 0.1;
        const angle = t * Math.PI * 16 + Math.PI; // Offset from ornaments
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;

        return (
           <mesh key={`light-${i}`} position={[x, y, z]}>
             <sphereGeometry args={[0.03, 8, 8]} />
             <meshStandardMaterial 
                color="#ffffaa" 
                emissive="#ffffaa" 
                emissiveIntensity={4} 
                toneMapped={false} 
             />
           </mesh>
        );
      })}
    </group>
  );
};