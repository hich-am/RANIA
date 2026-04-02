import { motion } from 'framer-motion';

export default function Hero() {
  const scrollToPortfolio = () => {
    const section = document.getElementById('portfolio');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full flex flex-col md:flex-row overflow-hidden bg-white">
      {/* Left side: Typography */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full flex flex-col justify-center px-8 md:px-16 lg:px-24 z-10 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="max-w-xl"
        >
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl uppercase leading-none tracking-tight text-brand-black mb-6">
            <span className="block">Rania</span>
            <span className="block italic text-zinc-500">Omari</span>
          </h1>
          
          <p className="font-sans text-sm md:text-base uppercase tracking-widest text-zinc-800 mb-4 font-medium">
            Model &bull; Actress &bull; Digital Creator
          </p>
          
          <p className="font-sans text-zinc-500 text-sm md:text-base max-w-sm leading-relaxed">
            Versatile talent for fashion, film and brand storytelling.
          </p>
        </motion.div>
      </div>

      {/* Right side: Portrait */}
      <div className="w-full md:w-1/2 h-1/2 md:h-full relative overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img 
            src="/hero.jpg" 
            alt="Rania Omari Editorial Portrait" 
            className="w-full h-full object-cover object-center"
          />
        </motion.div>
      </div>

      {/* Center Bottom Button */}
      <motion.button 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.8 }}
        onClick={scrollToPortfolio}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center justify-center gap-2 text-brand-black hover:text-zinc-500 transition-colors z-20 group bg-white/50 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none px-4 py-2 rounded-full"
      >
        <span className="font-sans text-xs uppercase tracking-[0.2em] font-medium">Enter Portfolio</span>
        <span className="block text-lg transform group-hover:translate-y-1 transition-transform">↓</span>
      </motion.button>
    </section>
  );
}
