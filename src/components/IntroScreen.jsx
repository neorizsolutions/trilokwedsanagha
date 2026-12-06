import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { useAudio } from '../context/useAudio';

const IntroScreen = ({ isOpened, setIsOpened }) => {
  const { playAudio } = useAudio();
  const [guestName] = useState(() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return params.get('guest') || '';
  });

  const handleOpen = () => {
    setIsOpened(true);
    playAudio();
  };

  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-maroon text-cream overflow-hidden"
        >
          {/* Subtle floral/mandala pattern background (using CSS radial gradients as a placeholder) */}
          <div className="absolute inset-0 opacity-10 pointer-events-none" style={{
            backgroundImage: `radial-gradient(circle at center, var(--color-secondary) 2px, transparent 3px)`,
            backgroundSize: `40px 40px`
          }}></div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="relative z-10 text-center px-4 max-w-2xl"
          >
            <p className="text-gold tracking-[0.3em] uppercase text-sm sm:text-base mb-6 font-medium">
              {guestName ? `Dear ${guestName}, You're Invited ❤️` : "You're Invited"}
            </p>
            
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-cream mb-4 drop-shadow-lg">
              {weddingData.couple.groom} <span className="text-gold italic text-4xl sm:text-6xl">&</span> {weddingData.couple.bride}
            </h1>
            
            <p className="text-gold/80 italic font-serif text-xl sm:text-2xl mb-12">
              To celebrate our wedding reception
            </p>

            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gold text-maroon-dark font-semibold tracking-widest uppercase text-sm sm:text-base rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.4)] hover:shadow-[0_0_25px_rgba(212,175,55,0.6)] transition-all duration-300"
            >
              Open Invitation
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroScreen;
