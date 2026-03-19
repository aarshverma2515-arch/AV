import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { MotionValue } from 'motion/react';

export function DottedGlobe({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);

  const particlesPosition = useMemo(() => {
    const count = 5000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const x = Math.sin(phi) * Math.cos(theta);
      const y = Math.sin(phi) * Math.sin(theta);
      const z = Math.cos(phi);
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      const scrollVal = scrollProgress.get();
      
      // Base rotation + scroll rotation
      groupRef.current.rotation.y += delta * 0.1;
      groupRef.current.rotation.y += scrollVal * 0.05; // Extra rotation on scroll
      groupRef.current.rotation.x = scrollVal * Math.PI * 0.5;

      // Calculate target position and scale based on scroll progress
      let targetY = -2;
      let targetX = 0;
      let targetScale = 2.5;

      if (scrollVal < 0.1) {
        // Semicircle at bottom
        targetY = -2;
        targetX = 0;
        targetScale = 2.5;
      } else if (scrollVal < 0.5) {
        // Center for Welcome & Get Started
        targetY = 0;
        targetX = 0;
        targetScale = 1.5;
      } else if (scrollVal < 0.7) {
        // Experience
        targetY = 0;
        targetX = 1.5;
        targetScale = 1.2;
      } else if (scrollVal < 0.9) {
        // Intro
        targetY = 0;
        targetX = -1.5;
        targetScale = 1.2;
      } else {
        // Contact
        targetY = -0.5;
        targetX = 0;
        targetScale = 1.5;
      }

      // Smooth interpolation
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, 0.05);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, 0.05);
      
      const currentScale = groupRef.current.scale.x;
      const newScale = THREE.MathUtils.lerp(currentScale, targetScale, 0.05);
      groupRef.current.scale.setScalar(newScale);
    }
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={particlesPosition.length / 3}
            array={particlesPosition}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial 
          size={0.012} 
          color="#e5e5e5" 
          transparent 
          opacity={0.8} 
          sizeAttenuation 
          blending={THREE.AdditiveBlending}
        />
      </points>
      <mesh>
        <sphereGeometry args={[0.98, 32, 32]} />
        <meshBasicMaterial color="#0a0a0a" transparent opacity={0.9} wireframe={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[0.99, 32, 32]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.05} wireframe={true} />
      </mesh>
    </group>
  );
}
