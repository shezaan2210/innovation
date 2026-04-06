
import { motion } from 'framer-motion';
import WordReveal from './WordReveal';

export default function AboutSection() {
  return (
    <section className="bg-black pt-32 md:pt-44 pb-10 md:pb-14 px-6 overflow-hidden relative bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)]">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-white/40 text-sm tracking-widest uppercase mb-12"
        >
          About Us
        </motion.p>
        
        <div className="text-4xl md:text-6xl lg:text-7xl text-white leading-[1.2] tracking-tight flex flex-wrap justify-center gap-x-3 gap-y-2 max-w-4xl">
          <WordReveal text="Pioneering" />
          <WordReveal text={<em className="font-['Instrument_Serif'] italic text-white/60">ideas</em>} />
          <WordReveal text="for" />
          <br className="hidden md:block w-full" />
          <WordReveal text={<span className="font-['Instrument_Serif'] italic text-white/60">minds that</span>} />
          <WordReveal text="create," />
          <WordReveal text="build," />
          <WordReveal text="and" />
          <WordReveal text="inspire." />
        </div>
      </div>
    </section>
  );
}