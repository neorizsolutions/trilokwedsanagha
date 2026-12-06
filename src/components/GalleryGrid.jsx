import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Lightbox from "yet-another-react-lightbox";
import Zoom from "yet-another-react-lightbox/plugins/zoom";
import "yet-another-react-lightbox/styles.css";
import { weddingData } from '../data/weddingData';

const GalleryGrid = () => {
  const [index, setIndex] = useState(-1);
  const [isExpanded, setIsExpanded] = useState(false);

  // Format images for Lightbox
  const slides = weddingData.gallery.map(img => ({ src: img }));
  
  const visibleGallery = isExpanded ? weddingData.gallery : weddingData.gallery.slice(0, 4);

  // Stagger animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        ease: "easeOut"
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <div className="flex flex-col items-center">
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-50px" }}
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4 w-full"
      >
        <AnimatePresence>
          {visibleGallery.map((image, i) => (
            <motion.div
              key={image} // use image URL as key for AnimatePresence
              variants={itemVariants}
              initial="hidden"
              animate="show"
              exit={{ opacity: 0, scale: 0.8, transition: { duration: 0.5 } }}
              className="relative group overflow-hidden rounded-2xl aspect-[4/5] bg-cream-dark border border-gold/25 ring-1 ring-inset ring-white/20 shadow-lg hover:shadow-2xl transition-all duration-700 cursor-pointer"
              onClick={() => setIndex(i)}
            >
              <img
                src={image}
                alt={`Gallery image ${i + 1}`}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-110 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-maroon-dark/55 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md border border-white/40 rounded-full opacity-0 group-hover:opacity-100 transform scale-50 group-hover:scale-100 transition-all duration-700 delay-100 flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {!isExpanded && weddingData.gallery.length > 4 && (
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.8 }}
          onClick={() => setIsExpanded(true)}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(212,175,55,0.4)" }}
          whileTap={{ scale: 0.95 }}
          className="mt-12 px-8 py-3 bg-white border border-gold text-maroon font-medium uppercase tracking-widest text-sm rounded-full shadow-lg transition-all duration-300"
        >
          View Full Gallery
        </motion.button>
      )}

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={slides}
        plugins={[Zoom]}
        animation={{ zoom: 500 }}
        zoom={{
          maxZoomPixelRatio: 3,
          zoomInMultiplier: 2,
        }}
        styles={{ container: { backgroundColor: "rgba(0, 0, 0, 0.9)" } }}
      />
    </div>
  );
};

export default GalleryGrid;
