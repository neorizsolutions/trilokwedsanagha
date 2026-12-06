import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { useAudio } from '../context/useAudio';
import { MandalaWatermark, LotusDivider } from './HinduMotifs';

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
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.75, ease: 'easeInOut' }}
          className="fixed inset-0 z-100 flex flex-col items-center justify-center bg-cream text-maroon overflow-hidden px-4"
        >
          {/* Subtle Mandala / Lotus watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <MandalaWatermark className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] text-gold opacity-[0.14]" />
          </div>

          {/* Ornamental inner hairline frame */}
          <div className="absolute inset-4 sm:inset-8 border border-gold/40 rounded-2xl pointer-events-none"></div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.85, ease: 'easeOut' }}
            className="relative z-10 text-center px-4 max-w-2xl"
          >
            <p className="text-gold-dark text-lg sm:text-xl font-serif mb-2 tracking-wider">
              ॐ · Shubhamastu
            </p>

            <p className="text-gold-dark tracking-[0.25em] sm:tracking-[0.3em] uppercase text-xs sm:text-base mb-5 font-medium">
              {guestName ? `Dear ${guestName}, You're Invited` : "You're Invited"}
            </p>

            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl text-maroon mb-4 drop-shadow-sm leading-tight">
              {weddingData.couple.groom}{' '}
              <span className="text-gold-dark italic text-4xl sm:text-6xl">&amp;</span>{' '}
              {weddingData.couple.bride}
            </h1>

            <LotusDivider className="my-6" />

            <p className="text-maroon/80 italic font-serif text-lg sm:text-2xl mb-10">
              To celebrate our wedding reception
            </p>

            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-maroon text-cream font-semibold tracking-widest uppercase text-sm sm:text-base rounded-sm border border-gold/40 shadow-[0_10px_25px_rgba(128,0,0,0.22)] hover:bg-maroon-dark hover:shadow-[0_14px_30px_rgba(128,0,0,0.3)] transition-all duration-300"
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
