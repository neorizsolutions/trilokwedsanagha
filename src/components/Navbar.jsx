import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { useAudio } from '../context/useAudio';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { isPlaying, toggleAudio } = useAudio();

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { name: 'Invitation', path: '#story' },
    { name: 'Events', path: '#events' },
    { name: 'Gallery', path: '#gallery' },
    { name: 'Location', path: '#location' },
    { name: 'RSVP', path: '#rsvp' },
  ];

  const handleNavClick = (e, path) => {
    e.preventDefault();
    setIsOpen(false);
    
    if (path === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'bg-cream/90 backdrop-blur-md shadow-sm' : 'bg-transparent py-2'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a href="#" onClick={(e) => handleNavClick(e, '#')} className="font-serif text-2xl text-maroon font-bold tracking-wider">
            T & A
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.path}
                onClick={(e) => handleNavClick(e, link.path)}
                className="text-sm tracking-widest uppercase transition-colors duration-300 text-gray-600 hover:text-maroon-light cursor-pointer"
              >
                {link.name}
              </a>
            ))}
            
            {/* Audio Toggle Button */}
            <button
              onClick={toggleAudio}
              className="text-maroon hover:text-gold transition-colors duration-300 ml-4 focus:outline-none"
              aria-label={isPlaying ? "Mute music" : "Play music"}
            >
              {isPlaying ? <FaVolumeUp size={20} /> : <FaVolumeMute size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button & Audio Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleAudio}
              className="text-maroon hover:text-gold transition-colors duration-300 focus:outline-none"
            >
              {isPlaying ? <FaVolumeUp size={22} /> : <FaVolumeMute size={22} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-maroon hover:text-gold-dark focus:outline-none"
            >
              {isOpen ? <HiX size={28} /> : <HiMenu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-cream-light border-t border-gold-light/30 shadow-lg"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col items-center">
              {links.map((link) => (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className="block px-3 py-3 rounded-md text-base tracking-widest uppercase w-full text-center text-gray-600 hover:text-maroon-light hover:bg-gold-light/10 cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
