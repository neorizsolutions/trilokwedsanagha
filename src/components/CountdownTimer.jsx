import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';

function getTimeLeft() {
  const targetDate = new Date(weddingData.date).getTime();
  const difference = targetDate - Date.now();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  };
}

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const timeBlocks = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <div className="flex justify-center gap-2.5 sm:gap-5">
      {timeBlocks.map((block) => (
        <div key={block.label} className="flex flex-col items-center">
          <div className="w-16 h-20 sm:w-24 sm:h-28 bg-maroon-dark/55 backdrop-blur-md border border-gold/40 rounded-2xl flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.28)] mb-2.5 overflow-hidden relative transition-all duration-300 hover:border-gold/70">
            <AnimatePresence mode="wait">
              <motion.span
                key={block.value}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="font-serif text-3xl sm:text-5xl text-cream font-bold tabular-nums drop-shadow-[0_2px_10px_rgba(0,0,0,0.4)]"
              >
                {block.value.toString().padStart(2, '0')}
              </motion.span>
            </AnimatePresence>
          </div>
          <span className="text-xs sm:text-sm tracking-[0.2em] uppercase text-gold-light/90 font-medium">
            {block.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default CountdownTimer;
