import { motion, MotionValue, useTransform } from 'motion/react';

export function GetStartedSection({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.3, 0.4, 0.5], [0, 1, 0]);
  const y = useTransform(progress, [0.3, 0.4, 0.5], [50, 0, -50]);

  return (
    <motion.section 
      style={{ opacity, y }} 
      className="absolute inset-0 flex items-center justify-center pointer-events-none px-6"
    >
      <div className="max-w-3xl text-center">
        <p className="text-sm md:text-base text-white/50 tracking-[0.3em] uppercase mb-6">The Philosophy</p>
        <h2 className="font-serif text-3xl md:text-5xl font-light tracking-tight text-white/90 leading-relaxed">
          Every pixel has a purpose. Every interaction tells a story. We don't just build websites; we engineer <span className="text-white">emotions</span>.
        </h2>
      </div>
    </motion.section>
  );
}
