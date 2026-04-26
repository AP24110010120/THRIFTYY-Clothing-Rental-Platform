import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import Logo from './Logo';

// Generate matching jagged points for the perfect puzzle-piece paper tear
const generateTear = () => {
  const segments = 150;
  const points = [];
  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * 100;
    let y = 50;
    // High-frequency small jags
    y += (Math.random() - 0.5) * 1.5;
    // Occasional deeper tears
    if (Math.random() > 0.85) {
      y += (Math.random() - 0.5) * 2.5; 
    }
    points.push(`${x.toFixed(2)}% ${y.toFixed(2)}%`);
  }
  return points;
};

const tearPoints = generateTear();

// Top half starts from top-right, to top-left, then left-to-right along the tear
const topClip = `polygon(100% 0, 0 0, ${tearPoints.join(', ')})`;
// Bottom half starts from bottom-left, to bottom-right, then right-to-left along the tear
const bottomClip = `polygon(0 100%, 100% 100%, ${tearPoints.slice().reverse().join(', ')})`;

const BrandMark = () => (
  <div className="flex flex-col items-center justify-center">
    <div className="flex items-center justify-center gap-4">
      <Logo className="w-12 h-12 text-white" />
      <h1 className="text-white text-5xl md:text-7xl font-sans font-black tracking-widest uppercase">
        Thriftyy
      </h1>
    </div>
    <span className="text-gray-400 tracking-[0.3em] text-sm md:text-base uppercase mt-3 font-bold">
      India's Premium Rental
    </span>
  </div>
);

const IntroAnimation = () => {
  const [isVisible, setIsVisible] = useState(true);

  // Keep it mounted long enough to finish the exit animations
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 2500); 
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[9999] pointer-events-none flex flex-col items-center justify-center overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ delay: 2.0, duration: 0.1 }}
    >
      {/* ───── TOP HALF (Torn) ───── */}
      <motion.div
        className="absolute inset-0 w-full h-full bg-[#050505] flex items-center justify-center"
        style={{ clipPath: topClip }}
        initial={{ y: 0 }}
        animate={{ y: '-100%' }}
        transition={{ delay: 1.0, duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
      >
        <BrandMark />
      </motion.div>

      {/* ───── BOTTOM HALF (Torn) ───── */}
      <motion.div
        className="absolute inset-0 w-full h-full bg-[#050505] flex items-center justify-center"
        style={{ clipPath: bottomClip }}
        initial={{ y: 0 }}
        animate={{ y: '100%' }}
        transition={{ delay: 1.0, duration: 1.0, ease: [0.76, 0, 0.24, 1] }}
      >
        <BrandMark />
      </motion.div>
    </motion.div>
  );
};

export default IntroAnimation;
