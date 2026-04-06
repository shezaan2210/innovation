import { useEffect, useRef } from 'react';
import { Globe, ArrowRight } from 'lucide-react';
import { FaInstagram, FaTwitter } from 'react-icons/fa';
import { motion, useScroll, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';
import WordReveal from './WordReveal';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 300]); // Parallax effect

  useEffect(() => {
    // Keep your existing vanilla JS video fade logic here 
    // (Omitted for brevity in this snippet, paste your existing useEffect content here)
  }, []);

  return (
    <section className="min-h-screen relative overflow-hidden flex flex-col">
      {/* Parallax Background Video */}
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%] -top-[10%] z-0">
        <video
          ref={videoRef}
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
          className="w-full h-full object-cover object-bottom"
          muted playsInline preload="auto" autoPlay loop
        />
      </motion.div>

      {/* Navbar */}
      <div className="relative z-20 px-6 py-6 w-full">
        <nav className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Globe className="w-6 h-6 text-white" />
            <span className="text-white font-semibold text-lg">Asme</span>
            <div className="hidden md:flex items-center gap-8 ml-8">
              <Magnetic><a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Features</a></Magnetic>
              <Magnetic><a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-colors">Pricing</a></Magnetic>
              <Magnetic><a href="#" className="text-white/80 hover:text-white text-sm font-medium transition-colors">About</a></Magnetic>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Magnetic><button className="text-white text-sm font-medium">Sign Up</button></Magnetic>
            <Magnetic>
              <button className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium hover:bg-white/5 transition-colors">
                Login
              </button>
            </Magnetic>
          </div>
        </nav>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[10%]">
        <div className="flex flex-wrap justify-center gap-x-4 text-7xl md:text-8xl lg:text-9xl text-white tracking-tight whitespace-nowrap font-['Instrument_Serif'] mb-8">
          <WordReveal text="Know" />
          <WordReveal text="it" />
          <WordReveal text={<em className="italic">all.</em>} />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-xl w-full mb-6"
        >
          <div className="liquid-glass rounded-full pl-6 pr-2 py-2 flex items-center gap-3">
            <input type="email" placeholder="Enter your email" className="bg-transparent border-none outline-none flex-1 text-white placeholder:text-white/40 text-sm" />
            <Magnetic>
              <button className="bg-white rounded-full p-3 text-black hover:bg-white/90 transition-colors">
                <ArrowRight className="w-5 h-5" />
              </button>
            </Magnetic>
          </div>
        </motion.div>

        <motion.p 
           initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.7 }}
           className="text-white text-sm leading-relaxed px-4 max-w-md mb-8">
          Stay updated with the latest news and insights. Subscribe to our newsletter today and never miss out on exciting updates.
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.9 }}>
          <Magnetic>
            <button className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors">
              Manifesto
            </button>
          </Magnetic>
        </motion.div>
      </div>

      {/* Social Icons Footer */}
      <div className="relative z-10 flex justify-center gap-4 pb-12 mt-auto">
        <Magnetic><button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white transition-all"><FaInstagram className="w-5 h-5" /></button></Magnetic>
        <Magnetic><button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white transition-all"><FaTwitter className="w-5 h-5" /></button></Magnetic>
        <Magnetic><button className="liquid-glass rounded-full p-4 text-white/80 hover:text-white transition-all"><Globe className="w-5 h-5" /></button></Magnetic>
      </div>
    </section>
  );
}