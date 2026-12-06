import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { weddingData } from '../data/weddingData';

const WhatsAppButton = () => {
  const shareMessage = encodeURIComponent(weddingData.contact.whatsappMessage);
  // Using a dynamic URL approach or generic for demo
  const shareUrl = typeof window !== 'undefined' && !['localhost', '127.0.0.1'].includes(window.location.hostname) ? encodeURIComponent('\n'+window.location.origin+window.location.pathname) : '';

  const whatsappUrl = `https://wa.me/?text=${shareMessage}${shareUrl}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 260, damping: 20, delay: 2 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-[0_4px_14px_rgba(37,211,102,0.6)] hover:bg-[#1ebe57] transition-colors duration-300 group"
      aria-label="Share on WhatsApp"
    >
      <FaWhatsapp size={32} />
      
      {/* Tooltip */}
      <span className="absolute right-16 px-3 py-2 bg-white text-gray-800 text-sm font-medium rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap pointer-events-none">
        Share Invitation
      </span>
    </motion.a>
  );
};

export default WhatsAppButton;
