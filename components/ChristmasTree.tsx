import React, { useMemo } from 'react';
import * as THREE from 'three';

export const ChristmasTree: React.FC = () => {
  // Emerald Green Material with subtle noise/roughness
  const treeMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: "#013220",
      roughness: 0.7,
      metalness: 0.1,
      flatShading: true, // Low poly style looks cleaner/more artistic often
    });
  }, []);

  // Layers of the tree
  const layers = [
    { scale: 2.2, y: 0, height: 2.0 },
    { scale: 1.8, y: 1.2, height: 1.8 },
    { scale: 1.4, y: 2.2, height: 1.6 },
    { scale: 1.0, y: 3.2, height: 1.4 },
    { scale: 0.6, y: 4.0, height: 1.2 },
  ];

  return (
    <group>
      {/* Trunk (barely visible but needed for grounding) */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.3, 0.4, 1.5, 8]} />
        <meshStandardMaterial color="#2d1b0e" roughness={0.9} />
      </mesh>

      {/* Tree Layers */}
      {layers.map((layer, index) => (
        <mesh 
          key={index} 
          position={[0, layer.y + 0.8, 0]} 
          castShadow 
          receiveShadow
          material={treeMaterial}
        >
          <coneGeometry args={[layer.scale, layer.height, 32]} />
        </mesh>
      ))}
    </group>
  );
};