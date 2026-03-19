import { motion, MotionValue, useTransform } from 'motion/react';

export function ExperienceSection({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.5, 0.6, 0.7], [0, 1, 0]);
  const x = useTransform(progress, [0.5, 0.6, 0.7], [-100, 0, 100]);

  return (
    <motion.section 
      style={{ opacity, x }} 
      className="absolute inset-0 flex flex-col justify-center px-8 md:px-24 pointer-events-none"
    >
      <div className="max-w-4xl w-full mx-auto md:mx-0">
        <p className="text-sm md:text-base text-white/50 tracking-[0.3em] uppercase mb-4">Selected Work</p>
        <h2 className="font-serif text-5xl md:text-7xl font-light mb-16 text-white">Experience</h2>
        
        <div className="space-y-16 border-l border-white/10 pl-8 md:pl-12">
          <div className="relative group">
            <div className="absolute -left-[33px] md:-left-[49px] top-3 w-2 h-2 rounded-full bg-white transition-transform group-hover:scale-150" />
            <h3 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-2">Senior Developer</h3>
            <p className="text-sm tracking-[0.1em] text-white/50 uppercase mb-4">Tech Innovators Inc. &mdash; 2022 to Present</p>
            <p className="text-lg text-white/70 leading-relaxed font-light max-w-2xl">
              Leading a team of engineers to build scalable web applications. Architecting 3D experiences and optimizing performance for millions of users globally.
            </p>
          </div>
          
          <div className="relative group">
            <div className="absolute -left-[33px] md:-left-[49px] top-3 w-2 h-2 rounded-full bg-white/30 transition-transform group-hover:scale-150 group-hover:bg-white" />
            <h3 className="text-3xl md:text-4xl font-light tracking-tight text-white/80 mb-2">Frontend Engineer</h3>
            <p className="text-sm tracking-[0.1em] text-white/40 uppercase mb-4">Creative Agency &mdash; 2019 to 2022</p>
            <p className="text-lg text-white/60 leading-relaxed font-light max-w-2xl">
              Developed award-winning marketing sites and interactive portfolios. Specialized in React, WebGL, and complex, fluid animations.
            </p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
