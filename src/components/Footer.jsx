import { FaHeart } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-maroon-dark text-cream-light py-12 text-center">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="font-serif text-3xl text-cream mb-2">Trilok &amp; Anagha</h2>
        <p className="text-gold-light/90 font-serif italic text-sm mb-3 tracking-wider">
          Shubhamastu · Mangalam Bhavatu
        </p>
        <p className="text-cream-dark mb-6 tracking-widest uppercase text-xs sm:text-sm">
          We can&apos;t wait to celebrate with you!
        </p>
        <div className="flex items-center justify-center space-x-2 text-gold">
          <div className="h-px bg-gold-dark w-16"></div>
          <FaHeart className="text-gold-light" />
          <div className="h-px bg-gold-dark w-16"></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
