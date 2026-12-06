import { motion } from 'framer-motion';

const ThankYou = () => {
  return (
    <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-black py-20">
      <motion.div 
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 10, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ 
          backgroundImage: `url('/images/couple/4.webp')`,
        }}
      >
        <div className="absolute inset-0 bg-maroon/80 backdrop-blur-sm mix-blend-multiply"></div>
      </motion.div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 rounded-full border border-gold/50 flex items-center justify-center mb-8">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
              <span className="text-gold text-2xl">💍</span>
            </div>
          </div>
          
          <h2 className="font-serif text-4xl sm:text-6xl text-cream mb-6 drop-shadow-lg leading-tight">
            Thank you for being part <br className="hidden sm:block" /> of our special day ❤️
          </h2>
          
          <div className="flex items-center justify-center space-x-4 mt-8">
            <div className="h-px bg-gold/50 w-24 sm:w-32"></div>
            <div className="w-2 h-2 rotate-45 bg-gold"></div>
            <div className="h-px bg-gold/50 w-24 sm:w-32"></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ThankYou;
