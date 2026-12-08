import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';

const VenueMap = () => {
  return (
    <div className="max-w-5xl mx-auto px-4">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <p className="text-gold-dark tracking-[0.25em] uppercase text-xs sm:text-sm font-medium mb-3">
            Directions
          </p>
          <div className="flex items-center justify-center space-x-3 mb-4">
            <FaMapMarkerAlt className="text-gold-dark text-2xl" />
            <h2 className="font-serif text-3xl sm:text-5xl text-maroon">Reception Venue</h2>
          </div>
          <div className="flex items-center justify-center space-x-4 mb-6">
            <div className="h-px bg-gold w-16 sm:w-24"></div>
            <div className="w-3 h-3 rotate-45 bg-gold"></div>
            <div className="h-px bg-gold w-16 sm:w-24"></div>
          </div>
          <p className="text-gray-800 max-w-2xl mx-auto font-semibold text-lg">
            {weddingData.venue.name}
          </p>
          <p className="text-gray-600 max-w-2xl mx-auto mt-1">
            {weddingData.venue.address}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
        className="w-full bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-gold/25"
      >
        <div className="relative w-full h-[300px] sm:h-[450px] overflow-hidden rounded-xl bg-gray-100">
          <iframe
            src={weddingData.venue.mapUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            title={`${weddingData.venue.name} Location`}
            className="w-full h-full"
          ></iframe>
        </div>
      </motion.div>
      <div className="text-center mt-6">
        <a
          href={weddingData.venue.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-gold px-6 py-3 text-maroon bg-white hover:bg-cream transition-colors"
        >
          <FaMapMarkerAlt aria-hidden="true" /> Open in Google Maps
        </a>
        <p className="text-sm text-gray-600 mt-3">If the map is unavailable, use the button above for directions.</p>
      </div>
    </div>
  );
};

export default VenueMap;
