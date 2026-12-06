import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaHeart, FaRegFrown } from 'react-icons/fa';
import { weddingData } from '../data/weddingData';

const RSVPSection = () => {
  const [message, setMessage] = useState('');
  const [submittedStatus, setSubmittedStatus] = useState(null); // 'yes' or 'no'

  const handleResponse = (status) => {
    setSubmittedStatus(status);
    
    // Construct WhatsApp message
    const baseMessage = status === 'yes' 
      ? "Hello Trilok & Anagha, I will be attending your reception on 27 January 2027 at Samudhra Hall." 
      : "Hello Trilok & Anagha, I am sorry I cannot attend your reception on 27 January 2027. Sending you both my blessings.";
      
    const finalMessage = message.trim() ? `${baseMessage}\n\nMessage: ${message}` : baseMessage;
    
    // Format phone number (remove any non-numeric characters)
    const phone = weddingData.contact.phoneNumber.replace(/\D/g,'');
    
    // Create WhatsApp URL
    const whatsappUrl = `https://wa.me/${phone}?text=${encodeURIComponent(finalMessage)}`;
    
    // Open WhatsApp in new tab
    if (typeof window !== 'undefined') {
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <section id="rsvp" className="py-24 px-4 bg-cream text-center relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-maroon/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"></div>
      
      <div className="max-w-3xl mx-auto relative z-10">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl text-maroon mb-4">Confirm Your Presence</h1>
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="h-px bg-gold w-16 sm:w-24"></div>
              <div className="w-3 h-3 rotate-45 bg-gold"></div>
              <div className="h-px bg-gold w-16 sm:w-24"></div>
            </div>
            <p className="text-gray-600 text-lg">
              Please let us know if you will be joining us on our special day ❤️
            </p>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
          className="bg-white p-8 sm:p-12 rounded-3xl shadow-2xl border border-gold/20"
        >
          <AnimatePresence mode="wait">
            {!submittedStatus ? (
              <motion.div 
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div>
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows="3"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-transparent transition-all resize-none text-gray-700"
                    placeholder="Leave a message for the couple (optional)"
                  ></textarea>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(212, 175, 55, 0.4)" }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleResponse('yes')}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-maroon text-cream rounded-xl font-medium transition-all shadow-lg border border-maroon-light"
                  >
                    <span>Yes, I will attend</span>
                    <FaHeart className="text-gold" />
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleResponse('no')}
                    className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-xl font-medium transition-colors border border-gray-200"
                  >
                    <span>Sorry, I can't make it</span>
                    <FaRegFrown />
                  </motion.button>
                </div>
                
                <p className="text-xs text-gray-400 mt-4 flex items-center justify-center gap-1">
                  <FaWhatsapp /> Powered by WhatsApp
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-10 text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                  className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner"
                >
                  <FaWhatsapp className="text-4xl" />
                </motion.div>
                
                <h3 className="font-serif text-3xl text-maroon mb-2">
                  {submittedStatus === 'yes' ? "Your WhatsApp message is ready" : "We'll miss you! 😔"}
                </h3>
                <p className="text-gray-600">
                  {submittedStatus === 'yes' 
                    ? "Please review and send your message in WhatsApp to confirm your attendance." 
                    : "Thanks for letting us know. Your message has been prepared in WhatsApp."}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default RSVPSection;
