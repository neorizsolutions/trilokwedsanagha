import { useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { weddingData } from '../data/weddingData';

// Helper for text reveal moved outside to prevent re-creation during render
const AnimatedText = ({ text, delayOffset = 0 }) => {
  return (
    <span className="inline-block">
      {Array.from(text).map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            ease: 'easeOut',
            delay: delayOffset + index * 0.03,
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
  const yBg = useTransform(scrollY, [0, 1000], [0, 260]);

  const [particles] = useState(() =>
    Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 8 + 4,
      duration: Math.random() * 3 + 3,
      delay: Math.random() * 2,
      yOffset: (Math.random() * 30 + 20) * (Math.random() > 0.5 ? 1 : -1),
    }))
  );

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-16 pb-12 sm:pt-14 sm:pb-12">
      {/* Background Image with Vignette Overlay and Parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{ y: yBg }}
        className="absolute inset-0 z-0 bg-black"
      >
        <img
          src="/images/couple/2.webp"
          alt="Trilok and Anagha smiling together"
          className="absolute inset-0 w-full h-full object-cover object-[50%_60%]"
        />
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/45 to-black/75 backdrop-blur-[1px]"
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
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 text-center mt-2">
        {/* Guest Personalization */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: 'easeOut' }}
          className="text-gold-light font-serif italic text-lg sm:text-2xl mb-3 sm:mb-4 drop-shadow-md"
        >
          {guestName ? `Dear ${guestName}, join us for our reception` : 'Join us for our reception'}
        </motion.p>

        <div>
          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-9xl text-cream mb-3 sm:mb-4 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)] flex flex-wrap justify-center items-center gap-x-3 sm:gap-x-8 leading-tight">
            <AnimatedText text={weddingData.couple.groom} delayOffset={0.15} />
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
              className="text-gold italic text-4xl sm:text-7xl md:text-8xl"
            >
              &amp;
            </motion.span>
            <AnimatedText text={weddingData.couple.bride} delayOffset={0.55} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8, ease: 'easeOut' }}
            className="text-gold-light tracking-[0.22em] sm:tracking-[0.35em] uppercase text-xs sm:text-base mb-5 sm:mb-6 font-medium drop-shadow-md"
          >
            {weddingData.hero.subtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.95, ease: 'easeOut' }}
            className="flex items-center justify-center space-x-4 mb-3 sm:mb-4"
          >
            <div className="h-px bg-gold/70 w-14 sm:w-32 shadow-sm"></div>
            <p className="text-lg sm:text-2xl font-serif text-cream-dark italic drop-shadow-md">
              Reception
            </p>
            <div className="h-px bg-gold/70 w-14 sm:w-32 shadow-sm"></div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.05, ease: 'easeOut' }}
            className="text-xl sm:text-3xl text-gold-light tracking-[0.2em] font-medium drop-shadow-md uppercase"
          >
            {weddingData.dateText}
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
