import { motion } from 'framer-motion';
import { FaCalendarAlt, FaClock, FaMapMarkerAlt } from 'react-icons/fa';

const EventCard = ({ event, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 1, delay: index * 0.15, ease: "easeOut" }}
      className="bg-white rounded-t-[10rem] rounded-b-xl overflow-hidden shadow-lg border border-gold/20 hover:shadow-2xl transition-all duration-500 group"
    >
      <div className="relative h-64 sm:h-80 overflow-hidden">
        <div className="absolute inset-0 bg-maroon/20 group-hover:bg-black/10 transition-colors duration-500 z-10"></div>
        <img 
          src={event.image} 
          alt={event.title} 
          loading="lazy"
          className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
        />
      </div>
      
      <div className="p-8 text-center bg-cream-light relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-cream-light rounded-full flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border border-gold"></div>
        </div>

        <h3 className="font-serif text-3xl text-maroon mb-4 pt-4">{event.title}</h3>
        
        <div className="space-y-3 text-sm text-gray-600 mb-6">
          <div className="flex items-center justify-center space-x-2">
            <FaCalendarAlt className="text-gold" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <FaClock className="text-gold" />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center justify-center space-x-2">
            <FaMapMarkerAlt className="text-gold" />
            <span>{event.venue}</span>
          </div>
        </div>
        
        <p className="text-gray-600 italic">
          {event.description}
        </p>
      </div>
    </motion.div>
  );
};

export default EventCard;
