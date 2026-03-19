import { motion, MotionValue, useTransform } from 'motion/react';
import { Linkedin, Instagram, Mail } from 'lucide-react';

export function ContactSection({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.85, 0.95], [0, 1]);
  const y = useTransform(progress, [0.85, 0.95], [50, 0]);

  return (
    <motion.section 
      style={{ opacity, y }} 
      className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
    >
      <p className="text-sm md:text-base text-white/50 tracking-[0.3em] uppercase mb-6">Let's Connect</p>
      <h2 className="font-serif text-5xl md:text-8xl font-light mb-20 text-white">
        Get in Touch
      </h2>
      
      <div className="flex gap-8 md:gap-16 pointer-events-auto">
        <a 
          href="https://linkedin.com/in/aarshverma" 
          target="_blank" 
          rel="noreferrer"
          className="group flex flex-col items-center gap-6 hover:-translate-y-2 transition-transform duration-500"
        >
          <div className="w-20 h-20 rounded-full bg-transparent border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-500">
            <Linkedin className="w-6 h-6 text-white group-hover:text-black transition-colors duration-500" strokeWidth={1.5} />
          </div>
          <span className="text-xs tracking-[0.2em] font-light text-white/50 group-hover:text-white uppercase transition-colors duration-500">LinkedIn</span>
        </a>
        
        <a 
          href="mailto:hello@aarshverma.com" 
          className="group flex flex-col items-center gap-6 hover:-translate-y-2 transition-transform duration-500"
        >
          <div className="w-20 h-20 rounded-full bg-transparent border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-500">
            <Mail className="w-6 h-6 text-white group-hover:text-black transition-colors duration-500" strokeWidth={1.5} />
          </div>
          <span className="text-xs tracking-[0.2em] font-light text-white/50 group-hover:text-white uppercase transition-colors duration-500">Email</span>
        </a>

        <a 
          href="https://instagram.com/aarshverma" 
          target="_blank" 
          rel="noreferrer"
          className="group flex flex-col items-center gap-6 hover:-translate-y-2 transition-transform duration-500"
        >
          <div className="w-20 h-20 rounded-full bg-transparent border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:border-white transition-colors duration-500">
            <Instagram className="w-6 h-6 text-white group-hover:text-black transition-colors duration-500" strokeWidth={1.5} />
          </div>
          <span className="text-xs tracking-[0.2em] font-light text-white/50 group-hover:text-white uppercase transition-colors duration-500">Instagram</span>
        </a>
      </div>
    </motion.section>
  );
}
