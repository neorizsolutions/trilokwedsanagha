import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import CountdownTimer from '../components/CountdownTimer';
import StoryTimeline from '../components/StoryTimeline';
import EventTimeline from '../components/EventTimeline';
import ThankYou from '../components/ThankYou';

const GalleryGrid = lazy(() => import('../components/GalleryGrid'));
const VenueMap = lazy(() => import('../components/VenueMap'));
const RSVPSection = lazy(() => import('../components/RSVPSection'));

const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="bg-cream min-h-screen"
    >
      <HeroSection />
      <section aria-label="Save the Date Countdown" className="py-12 sm:py-14 px-4 bg-maroon text-center border-y border-gold/25">
        <div className="max-w-4xl mx-auto">
          <p className="text-gold-light tracking-[0.25em] uppercase text-xs sm:text-sm font-medium mb-6">
            Counting Down to Our Reception
          </p>
          <CountdownTimer />
        </div>
      </section>
      <StoryTimeline />
      <EventTimeline />
      
      <section id="gallery" className="py-20 sm:py-24 px-4 bg-cream text-center max-w-6xl mx-auto border-t border-gold/15">
        <div className="text-center mb-14 sm:mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <p className="text-gold-dark tracking-[0.25em] uppercase text-xs sm:text-sm font-medium mb-3">
              Captured Moments
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-maroon mb-4">Our Memories</h2>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="h-px bg-gold w-16 sm:w-24"></div>
              <div className="w-3 h-3 rotate-45 bg-gold"></div>
              <div className="h-px bg-gold w-16 sm:w-24"></div>
            </div>
          </motion.div>
        </div>
        <Suspense fallback={<div className="h-96 flex items-center justify-center text-gold italic">Loading gallery...</div>}>
          <GalleryGrid />
        </Suspense>
      </section>
      
      <section id="location" className="py-20 sm:py-24 bg-white relative border-t border-gold/15">
        <Suspense fallback={<div className="h-96 flex items-center justify-center text-gold italic">Loading map...</div>}>
          <VenueMap />
        </Suspense>
      </section>

      <Suspense fallback={<div className="h-96 flex items-center justify-center text-gold italic">Loading RSVP...</div>}>
        <RSVPSection />
      </Suspense>
      <ThankYou />
    </motion.div>
  );
};

export default Home;
