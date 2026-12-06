import { motion } from 'framer-motion';
import { FaMapMarkerAlt } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';

const VenueMap = () => {
  return (
    <div className="mt-20">
      <div className="text-center mb-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <FaMapMarkerAlt className="text-gold text-2xl" />
            <h2 className="font-serif text-3xl sm:text-4xl text-maroon">Reception Venue</h2>
          </div>
          <p className="text-gray-600 max-w-2xl mx-auto font-medium">
            {weddingData.venue.name}
          </p>
          <p className="text-gray-500 max-w-2xl mx-auto mt-1">
            {weddingData.venue.address}
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        className="w-full max-w-5xl mx-auto bg-white p-3 sm:p-4 rounded-2xl shadow-xl border border-gold/20"
      >
        <div className="relative w-full h-[300px] sm:h-[450px] overflow-hidden rounded-xl bg-gray-100">
          <iframe 
            src={weddingData.venue.mapUrl} 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title={`${weddingData.venue.name} Location`}
            className="w-full h-full"
          ></iframe>
        </div>
      </motion.div>
    </div>
  );
};

export default VenueMap;
