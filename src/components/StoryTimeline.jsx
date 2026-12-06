import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';
import { LotusDivider } from './HinduMotifs';

export default function StoryTimeline() {
  return (
    <section id="story" className="py-20 sm:py-24 px-4 sm:px-6 bg-cream text-center max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8 }}
      >
        <p className="text-gold-dark text-sm sm:text-base tracking-[0.25em] uppercase font-medium mb-2">
          ॐ · Shubhamastu
        </p>
        <p className="font-serif italic text-xl sm:text-2xl text-gold-dark mb-4">
          {weddingData.story.quote}
        </p>
        <h2 className="font-serif text-4xl sm:text-5xl text-maroon mb-4">
          {weddingData.couple.groom} &amp; {weddingData.couple.bride}
        </h2>

        <LotusDivider className="mb-8" />

        <p className="text-base sm:text-lg text-gray-700 max-w-2xl mx-auto leading-relaxed">
          We are delighted to invite you to celebrate our wedding reception.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 sm:gap-10 my-10 sm:my-12">
          <div className="bg-white/85 border border-gold/25 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-serif text-3xl text-maroon mb-2">
              {weddingData.couple.groomFullName}
            </h3>
            <p className="text-gray-700 font-medium">S/o Lokesan &amp; Prabhala</p>
            <p className="text-gray-600 text-sm mt-1">Thruthiyil House, Kolathara, Kozhikode</p>
          </div>

          <div className="bg-white/85 border border-gold/25 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h3 className="font-serif text-3xl text-maroon mb-2">
              {weddingData.couple.brideFullName}
            </h3>
            <p className="text-gray-700 font-medium">D/o Sudarsanan &amp; Anitha Sudarsanan</p>
            <p className="text-gray-600 text-sm mt-1">Thykoodam, Kochi</p>
          </div>
        </div>

        <div className="bg-white/85 border border-gold/25 rounded-2xl p-6 sm:p-7 shadow-sm max-w-2xl mx-auto mb-10">
          <p className="text-gold-dark tracking-[0.2em] uppercase text-xs sm:text-sm font-medium mb-2">
            Sharing our love and happiness with
          </p>
          <p className="font-serif text-2xl sm:text-3xl text-maroon">
            Ronal Eldridge, Lobilona &amp; Rajeev
          </p>
        </div>

        <p className="text-base sm:text-lg text-gray-700 leading-relaxed max-w-2xl mx-auto">
          Following our wedding ceremony at Chottanikkara Devi Temple on 24th January 2027.
        </p>
        <p className="text-base sm:text-lg text-maroon font-serif mt-4 italic">
          Your presence and blessings would mean the world to us.
        </p>
      </motion.div>
    </section>
  );
}
