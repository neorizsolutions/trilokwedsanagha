import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import { useAudio } from '../context/useAudio';

const NAV_LINKS = [
  { name: 'Invitation', path: '#story' },
  { name: 'Events', path: '#events' },
  { name: 'Gallery', path: '#gallery' },
  { name: 'Location', path: '#location' },
  { name: 'RSVP', path: '#rsvp' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const { isPlaying, toggleAudio } = useAudio();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 50);
      if (y < 200) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.path.slice(1));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, path) => {
    e.preventDefault();
    setIsOpen(false);

    if (path === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('');
      return;
    }

    const element = document.querySelector(path);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(path);
    }
  };

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-cream/95 backdrop-blur-md shadow-sm border-b border-gold/20'
          : 'bg-gradient-to-b from-black/55 via-black/25 to-transparent py-1'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <a
            href="#"
            onClick={(e) => handleNavClick(e, '#')}
            className={`font-serif text-2xl font-bold tracking-wider transition-colors ${
              isScrolled ? 'text-maroon' : 'text-cream drop-shadow-sm'
            }`}
          >
            T &amp; A
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.path;
              return (
                <a
                  key={link.name}
                  href={link.path}
                  onClick={(e) => handleNavClick(e, link.path)}
                  className={`relative py-1 text-sm tracking-widest uppercase transition-colors duration-300 cursor-pointer ${
                    isScrolled
                      ? isActive
                        ? 'text-maroon font-semibold'
                        : 'text-gray-700 hover:text-maroon'
                      : isActive
                        ? 'text-gold-light font-semibold drop-shadow-sm'
                        : 'text-cream/90 hover:text-gold-light drop-shadow-sm'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 bg-gold rounded-full" />
                  )}
                </a>
              );
            })}

            {/* Audio Toggle Button */}
            <button
              onClick={toggleAudio}
              className={`transition-colors duration-300 ml-4 focus:outline-none ${
                isScrolled ? 'text-maroon hover:text-gold-dark' : 'text-cream hover:text-gold-light'
              }`}
              aria-label={isPlaying ? 'Mute music' : 'Play music'}
            >
              {isPlaying ? <FaVolumeUp size={20} /> : <FaVolumeMute size={20} />}
            </button>
          </div>

          {/* Mobile Menu Button & Audio Toggle */}
          <div className="md:hidden flex items-center space-x-4">
            <button
              onClick={toggleAudio}
              className={`transition-colors duration-300 focus:outline-none ${
                isScrolled ? 'text-maroon hover:text-gold-dark' : 'text-cream hover:text-gold-light'
              }`}
              aria-label={isPlaying ? 'Mute music' : 'Play music'}
            >
              {isPlaying ? <FaVolumeUp size={22} /> : <FaVolumeMute size={22} />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none ${
                isScrolled ? 'text-maroon hover:text-gold-dark' : 'text-cream hover:text-gold-light'
              }`}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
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
            className="md:hidden bg-cream-light border-t border-gold/25 shadow-lg overflow-hidden"
          >
            <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 flex flex-col items-center">
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.path;
                return (
                  <a
                    key={link.name}
                    href={link.path}
                    onClick={(e) => handleNavClick(e, link.path)}
                    className={`block px-3 py-3 rounded-md text-base tracking-widest uppercase w-full text-center cursor-pointer ${
                      isActive
                        ? 'text-maroon font-semibold bg-gold-light/20'
                        : 'text-gray-700 hover:text-maroon hover:bg-gold-light/15'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
