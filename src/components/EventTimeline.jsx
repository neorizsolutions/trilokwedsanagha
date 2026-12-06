import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { weddingData } from '../data/weddingData';

const EventTimeline = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const visibleEvents = isExpanded ? weddingData.events : weddingData.events.slice(0, 2);

  return (
    <section id="events" className="py-24 px-4 bg-white text-center max-w-6xl mx-auto">
      <div className="text-center mb-16">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <h1 className="font-serif text-4xl sm:text-5xl text-maroon mb-4">Wedding Events</h1>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-gold w-16 sm:w-24"></div>
            <div className="w-3 h-3 rotate-45 bg-gold"></div>
            <div className="h-px bg-gold w-16 sm:w-24"></div>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Join us as we celebrate our union with joy, love, and laughter.
          </p>
        </motion.div>
      </div>

      <div className="relative wrap overflow-hidden p-4 sm:p-10 h-full flex flex-col items-center">
        {/* Central Vertical Line */}
        <div className="border-2-2 absolute border-opacity-20 border-maroon h-full border hidden md:block" style={{ left: '50%' }}></div>

        <AnimatePresence>
          {visibleEvents.map((event, index) => {
            const isLeft = index % 2 === 0;

            return (
              <motion.div 
                key={event.id}
                initial={{ opacity: 0, x: isLeft ? -50 : 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9, height: 0, margin: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
                className={`mb-16 flex justify-between items-center w-full flex-col md:flex-row ${isLeft ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Empty Spacer */}
                <div className="order-1 w-5/12 hidden md:block"></div>
                
                {/* Central Dot */}
                <div className="z-20 hidden md:flex items-center order-1 bg-maroon shadow-xl w-6 h-6 rounded-full border-4 border-white absolute left-1/2 transform -translate-x-1/2"></div>
                
                {/* Content Card */}
                <motion.div 
                  whileHover={{ y: -10 }}
                  className={`order-1 bg-cream rounded-t-[5rem] rounded-b-xl shadow-xl border border-gold/20 w-full md:w-5/12 overflow-hidden flex flex-col group transition-all duration-500 hover:shadow-[0_20px_40px_-15px_rgba(128,0,0,0.3)]`}
                >
                  <div className="relative h-64 sm:h-80 overflow-hidden w-full">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-1000 ease-in-out"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 w-full p-6 text-left">
                      <h3 className="font-serif text-3xl text-cream mb-2 drop-shadow-md">{event.title}</h3>
                      <p className="text-gold-light tracking-wider text-sm font-medium drop-shadow-md">
                        {event.date}
                      </p>
                    </div>
                  </div>

                  <div className="p-8 text-center bg-white flex-1">
                    <div className="space-y-4 mb-6">
                      <div className="flex flex-col items-center justify-center text-maroon font-medium border-b border-gold/20 pb-4">
                        <span className="text-xl">{event.time}</span>
                      </div>
                      <div className="flex flex-col items-center justify-center text-gray-700">
                        <span className="font-semibold text-lg">{event.venue}</span>
                      </div>
                    </div>
                    <p className="text-gray-600 font-light leading-relaxed italic">
                      {event.description}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {!isExpanded && weddingData.events.length > 2 && (
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.8 }}
            onClick={() => setIsExpanded(true)}
            whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(128,0,0,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="mt-8 px-8 py-3 bg-maroon border border-maroon text-white font-medium uppercase tracking-widest text-sm rounded-full shadow-lg transition-all duration-300 z-10"
          >
            View All Events
          </motion.button>
        )}
      </div>
    </section>
  );
};

export default EventTimeline;
