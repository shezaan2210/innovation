import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';

export default function FeaturedVideoSection() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax the video inside its container
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section ref={containerRef} className="bg-black pt-6 md:pt-10 pb-20 md:pb-32 px-6 overflow-hidden flex justify-center">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: [0.33, 1, 0.68, 1] }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-6xl relative rounded-3xl overflow-hidden aspect-video"
      >
        <motion.video
          style={{ y }}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260402_054547_9875cfc5-155a-4229-8ec8-b7ba7125cbf8.mp4"
          className="absolute inset-0 w-full h-[120%] -top-[10%] object-cover"
          muted autoPlay loop playsInline preload="auto"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 flex flex-col md:flex-row justify-between items-end gap-6">
          <div className="liquid-glass rounded-2xl p-6 md:p-8 max-w-md w-full backdrop-blur-md">
            <h3 className="text-white/50 text-xs tracking-widest uppercase mb-3">Our Approach</h3>
            <p className="text-white text-sm md:text-base leading-relaxed">
              We believe in the power of curiosity-driven exploration. Every project starts with a question, and every answer opens a new door to innovation.
            </p>
          </div>
          
          <Magnetic>
            <button className="liquid-glass rounded-full px-8 py-4 text-white text-sm font-medium w-full md:w-auto shrink-0 bg-white/5 hover:bg-white/10 transition-colors backdrop-blur-md">
              Explore more
            </button>
          </Magnetic>
        </div>
      </motion.div>
    </section>
  );
}