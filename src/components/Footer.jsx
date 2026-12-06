import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-maroon-dark text-cream-light py-12 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-serif text-3xl mb-4">Trilok & Anagha</h2>
        <p className="text-cream-dark mb-6 tracking-widest uppercase text-sm">
          We can't wait to celebrate with you!
        </p>
        <div className="flex items-center justify-center space-x-2 text-gold mb-8">
          <div className="h-px bg-gold-dark w-16"></div>
          <FaHeart className="text-gold-light" />
          <div className="h-px bg-gold-dark w-16"></div>
        </div>
        <p className="text-xs text-cream-dark/60">
          &copy; {new Date().getFullYear()} Trilok Weds Anagha. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
