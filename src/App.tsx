import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import { useScroll, useTransform, motion } from 'motion/react';
import { DottedGlobe } from './components/DottedGlobe';
import { HeroSection } from './components/HeroSection';
import { WelcomeSection } from './components/WelcomeSection';
import { GetStartedSection } from './components/GetStartedSection';
import { ExperienceSection } from './components/ExperienceSection';
import { IntroSection } from './components/IntroSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <div ref={containerRef} className="relative h-[600vh] bg-[#050505] text-white selection:bg-white/20">
      {/* Fixed 3D Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.2} />
          <directionalLight position={[10, 10, 5]} intensity={2} />
          <Stars radius={100} depth={50} count={3000} factor={3} saturation={0} fade speed={0.5} />
          <DottedGlobe scrollProgress={scrollYProgress} />
          <EffectComposer>
            <Bloom luminanceThreshold={0.2} luminanceSmoothing={0.9} height={300} intensity={1.5} />
          </EffectComposer>
        </Canvas>
      </div>

      {/* Scrollable Content Overlays */}
      <div className="relative z-10 w-full h-full">
        <div className="sticky top-0 h-screen w-full overflow-hidden">
          <HeroSection progress={scrollYProgress} />
          <WelcomeSection progress={scrollYProgress} />
          <GetStartedSection progress={scrollYProgress} />
          <ExperienceSection progress={scrollYProgress} />
          <IntroSection progress={scrollYProgress} />
          <ContactSection progress={scrollYProgress} />
        </div>
      </div>
    </div>
  );
}
