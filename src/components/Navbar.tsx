import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md border-b border-zinc-100' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <button 
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
          className="font-serif text-xl tracking-wider text-brand-black cursor-pointer uppercase focus:outline-none"
        >
          Rania.
        </button>
        
        <div className="hidden md:flex items-center gap-10">
          {['Portfolio', 'On Screen', 'About', 'Contact'].map((item) => (
            <button 
              key={item}
              onClick={() => scrollTo(item.toLowerCase().replace(' ', '-'))}
              className="font-sans text-xs uppercase tracking-[0.2em] text-zinc-500 hover:text-brand-black transition-colors focus:outline-none"
            >
              {item}
            </button>
          ))}
        </div>
        
        <button 
          onClick={() => scrollTo('contact')}
          className="md:hidden font-sans text-[10px] uppercase tracking-[0.2em] text-brand-black border border-brand-black/20 px-3 py-1.5 rounded-full"
        >
          Book
        </button>
      </div>
    </motion.nav>
  );
}
