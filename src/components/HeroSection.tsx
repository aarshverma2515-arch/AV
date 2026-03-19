import { motion, MotionValue, useTransform } from 'motion/react';

export function HeroSection({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.05, 0.15], [1, 0]);
  const y = useTransform(progress, [0.05, 0.15], [0, -100]);
  const scale = useTransform(progress, [0.05, 0.15], [1, 0.95]);

  return (
    <motion.section 
      style={{ opacity, y, scale }} 
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="overflow-hidden">
        <motion.h1 
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-6xl md:text-[9vw] leading-none font-light tracking-tight text-white"
        >
          AARSH VERMA
        </motion.h1>
      </div>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="mt-8 flex items-center gap-4"
      >
        <div className="h-[1px] w-12 bg-white/30" />
        <p className="text-sm md:text-base text-white/60 font-light tracking-[0.2em] uppercase">
          Creative Developer
        </p>
        <div className="h-[1px] w-12 bg-white/30" />
      </motion.div>
    </motion.section>
  );
}
