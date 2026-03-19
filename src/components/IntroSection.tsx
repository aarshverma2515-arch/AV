import { motion, MotionValue, useTransform } from 'motion/react';

export function IntroSection({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.7, 0.8, 0.9], [0, 1, 0]);
  const x = useTransform(progress, [0.7, 0.8, 0.9], [100, 0, -100]);

  return (
    <motion.section 
      style={{ opacity, x }} 
      className="absolute inset-0 flex flex-col justify-center items-end px-8 md:px-24 pointer-events-none"
    >
      <div className="max-w-2xl w-full text-right mx-auto md:mx-0">
        <p className="text-sm md:text-base text-white/50 tracking-[0.3em] uppercase mb-4">The Architect</p>
        <h2 className="font-serif text-5xl md:text-7xl font-light mb-12 text-white">About Me</h2>
        <p className="text-2xl md:text-4xl font-light leading-relaxed text-white/90 font-serif italic">
          I'm <span className="text-white font-medium not-italic">AARSH VERMA</span>, a creative developer blending design and engineering. 
        </p>
        <p className="mt-8 text-lg md:text-xl text-white/60 font-light leading-relaxed">
          I specialize in building immersive digital experiences that push the boundaries of the web. When I'm not coding, I'm exploring new technologies, designing interfaces, and learning about 3D graphics.
        </p>
      </div>
    </motion.section>
  );
}
