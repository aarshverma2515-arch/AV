import { motion, MotionValue, useTransform } from 'motion/react';

export function WelcomeSection({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.1, 0.2, 0.3], [0, 1, 0]);
  const y = useTransform(progress, [0.1, 0.2, 0.3], [50, 0, -50]);

  return (
    <motion.section 
      style={{ opacity, y }} 
      className="absolute inset-0 flex items-center justify-center pointer-events-none px-6"
    >
      <div className="max-w-4xl text-center">
        <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
          I craft digital experiences that live at the intersection of <span className="italic text-white/70">art</span> and <span className="italic text-white/70">technology</span>.
        </h2>
      </div>
    </motion.section>
  );
}
