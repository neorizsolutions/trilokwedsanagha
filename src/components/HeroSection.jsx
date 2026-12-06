import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import CountdownTimer from './CountdownTimer';

// Helper for text reveal moved outside to prevent re-creation during render
const AnimatedText = ({ text, delayOffset = 0 }) => {
  return (
    <span className="inline-block">
      {Array.from(text).map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: "easeOut",
            delay: delayOffset + index * 0.05,
          }}
          className="inline-block"
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
};

const HeroSection = () => {
  const [guestName] = useState(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return params.get('guest') || '';
  });

  const { scrollY } = useScroll();
  // Parallax transform: as user scrolls down, background moves down slightly slower than the foreground
  const yBg = useTransform(scrollY, [0, 1000], [0, 300]);

  // Generate random particles for the floating petal effect
  const particles = useState(() => Array.from({ length: 20 }).map((_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 8 + 4,
    duration: Math.random() * 3 + 3, // 3-6s
    delay: Math.random() * 2,
    yOffset: (Math.random() * 30 + 20) * (Math.random() > 0.5 ? 1 : -1), // Random up/down float distance
  })))[0];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-10 sm:pt-0">
      {/* Background Video with Dark Overlay and Parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 1.2 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 8, ease: "easeOut" }}
        style={{ y: yBg }}
        className="absolute inset-0 z-0 bg-black"
      >
        <img src="/images/couple/2.webp" alt="Trilok and Anagha smiling together" className="absolute inset-0 w-full h-full object-cover object-[50%_60%]" />
        {/* Dark Overlay (40-60% opacity) */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, delay: 0.5 }}
          className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
        ></motion.div>
      </motion.div>

      {/* Floating Particles (Petals/Dust) - Hidden on mobile for performance */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none hidden sm:block">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            className="absolute rounded-full bg-gold/30 blur-[1px]"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
            }}
            animate={{
              y: [0, p.yOffset, 0],
              opacity: [0.4, 0.8, 0.4],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 text-center mt-10">

        {/* Guest Personalization */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeOut" }}
          className="text-gold-light font-serif italic text-xl sm:text-2xl mb-8 drop-shadow-md"
        >
          {guestName ? `Dear ${guestName}, join us for our reception` : "Join us for our reception"}
        </motion.p>

        <div>
          <h1 className="font-serif text-6xl sm:text-7xl md:text-9xl text-cream mb-6 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] flex flex-wrap justify-center items-center gap-x-4 sm:gap-x-8">
            <AnimatedText text={weddingData.couple.groom} delayOffset={1.0} />
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 2.0, ease: "easeOut" }}
              className="text-gold italic text-5xl sm:text-7xl md:text-8xl"
            >
              &
            </motion.span>
            <AnimatedText text={weddingData.couple.bride} delayOffset={2.5} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 3.5, ease: "easeOut" }}
            className="text-gold tracking-[0.4em] uppercase text-sm sm:text-lg mb-12 font-medium drop-shadow-md"
          >
            {weddingData.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 4, ease: "easeOut" }}
            className="flex items-center justify-center space-x-4 mb-8"
          >
            <div className="h-px bg-gold/70 w-16 sm:w-32 shadow-sm"></div>
            <p className="text-xl sm:text-2xl font-serif text-cream-dark italic drop-shadow-md">
              Reception
            </p>
            <div className="h-px bg-gold/70 w-16 sm:w-32 shadow-sm"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 4.3, ease: "easeOut" }}
            className="text-2xl sm:text-4xl text-gold-light tracking-[0.2em] font-medium mb-12 drop-shadow-md uppercase"
          >
            {weddingData.dateText}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 4.8, ease: "easeOut" }}
          className="inline-block"
        >
          <CountdownTimer />
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 6, duration: 1 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-20 cursor-pointer"
        onClick={() => {
          const el = document.getElementById('story');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        role="button"
        aria-label="Scroll to our story"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <svg className="w-6 h-6 text-gold" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
