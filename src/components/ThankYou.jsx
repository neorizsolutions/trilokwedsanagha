import { motion } from 'framer-motion';
import { FaHeart } from 'react-icons/fa';

const ThankYou = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black py-20 border-t border-gold/20">
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 1.6, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/couple/4.webp')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-maroon/85 via-maroon/75 to-maroon-dark/90 backdrop-blur-[2px]"></div>
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full border border-gold/60 flex items-center justify-center mb-7 shadow-[0_0_24px_rgba(212,175,55,0.25)]">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
              <span className="font-serif text-gold-light text-sm tracking-widest font-semibold">
                T &amp; A
              </span>
            </div>
          </div>

          <h2 className="font-serif text-4xl sm:text-6xl text-cream mb-4 drop-shadow-lg leading-tight">
            Thank you for being part <br className="hidden sm:block" /> of our special day
          </h2>

          <p className="text-gold-light/90 font-serif italic text-lg sm:text-xl tracking-wide mb-5">
            Mangalam Bhavatu
          </p>

          <div className="mb-6">
            <p className="text-gold-light/85 tracking-[0.2em] uppercase text-xs sm:text-sm mb-1.5">
              Sharing our love and happiness with
            </p>
            <p className="font-serif text-xl sm:text-2xl text-cream drop-shadow">
              Ronal Eldridge, Lobilona &amp; Rajeev
            </p>
          </div>

          <div className="flex items-center justify-center space-x-4 mt-2">
            <div className="h-px bg-gold/60 w-20 sm:w-32"></div>
            <FaHeart className="text-gold-light text-sm" />
            <div className="h-px bg-gold/60 w-20 sm:w-32"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThankYou;
