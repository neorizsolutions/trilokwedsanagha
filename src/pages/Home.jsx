import { lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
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
      <StoryTimeline />
      <EventTimeline />
      
      <section id="gallery" className="py-24 px-4 bg-cream text-center max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl text-maroon mb-4">Our Memories</h1>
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
      
      <section id="location" className="py-24 bg-white relative">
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
