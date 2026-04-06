import React from 'react';
import { motion } from 'framer-motion';

export default function WordReveal({ text, className }: { text: React.ReactNode, className?: string }) {
  // If text is a string, split it. If it involves JSX elements, we render it directly wrapped in motion
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "110%", rotate: 2 }}
        whileInView={{ y: 0, rotate: 0 }}
        transition={{ duration: 1, ease: [0.33, 1, 0.68, 1] }}
        viewport={{ once: true }}
      >
        {text}
      </motion.div>
    </div>
  );
}