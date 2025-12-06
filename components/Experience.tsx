import React, { useRef } from 'react';
import { OrbitControls, Environment, PerspectiveCamera, Sparkles, ContactShadows, Float } from '@react-three/drei';
import { EffectComposer, Bloom, Vignette, Noise } from '@react-three/postprocessing';
import { ChristmasTree } from './ChristmasTree';
import { Decor } from './Decor';

const Experience: React.FC = () => {
  const controlsRef = useRef<any>(null);

  return (
    <>
      {/* --- Controls --- */}
      <OrbitControls 
        ref={controlsRef}
        minPolarAngle={Math.PI / 3} 
        maxPolarAngle={Math.PI / 1.8}
        enablePan={false}
        minDistance={5}
        maxDistance={12}
        autoRotate
        autoRotateSpeed={0.5}
        dampingFactor={0.05}
      />

      {/* --- Environment & Lighting --- */}
      {/* We use a studio environment to give nice reflections on the gold */}
      <Environment preset="city" environmentIntensity={0.8} />
      
      {/* Mood Lighting */}
      <ambientLight intensity={0.2} color="#001a10" />
      
      {/* Key Light - Warm Gold */}
      <spotLight 
        position={[5, 8, 5]} 
        angle={0.5} 
        penumbra={1} 
        intensity={20} 
        castShadow 
        color="#fff5cc"
        shadow-bias={-0.0001}
      />
      
      {/* Rim Light - Cool Blue/Green to separate from background */}
      <spotLight 
        position={[-5, 5, -5]} 
        angle={0.5} 
        penumbra={1} 
        intensity={10} 
        color="#aaddff" 
      />

      {/* Fill Light - Low warm */}
      <pointLight position={[0, -2, 3]} intensity={5} color="#D4AF37" distance={10} />

      {/* --- Scene Content --- */}
      <group position={[0, -2, 0]}>
        
        {/* The Tree */}
        <Float speed={1.5} rotationIntensity={0.05} floatIntensity={0.1}>
          <ChristmasTree />
          <Decor />
        </Float>

        {/* Floor Reflections/Shadows */}
        <ContactShadows 
          opacity={0.7} 
          scale={20} 
          blur={2.5} 
          far={5} 
          resolution={512} 
          color="#000000" 
        />
        
        {/* Magical Atmosphere */}
        <Sparkles 
          count={150} 
          scale={[8, 8, 8]} 
          size={4} 
          speed={0.4} 
          opacity={0.8} 
          color="#FEDC56"
        />
      </group>

      {/* --- Post Processing --- */}
      <EffectComposer disableNormalPass>
        {/* Cinematic Bloom - Key for the "Luxury" look */}
        <Bloom 
          luminanceThreshold={1.2} 
          mipmapBlur 
          intensity={1.8} 
          radius={0.7} 
        />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
        <Noise opacity={0.02} />
      </EffectComposer>
    </>
  );
};

export default Experience;