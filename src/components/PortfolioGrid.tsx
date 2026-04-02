import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const projects = [
  { id: 1, category: "Fashion", title: "Vogue Editorial", img: "/jpn4qi4b0zzwpluhrdjm.jpg", width: "w-[280px] md:w-[400px]" },
  { id: 2, category: "Beauty", title: "Skincare Campaign", img: "/kwszya6ifktkuz3mnmlb.jpg", width: "w-[300px] md:w-[450px]" },
  { id: 3, category: "Acting", title: "Short Film Lead", img: "/sj2s4eruv85teeltfmdp.jpg", width: "w-[350px] md:w-[500px]" },
  { id: 4, category: "Commercial", title: "Global Ad", img: "/hero.jpg", width: "w-[280px] md:w-[350px]" },
  { id: 5, category: "Theatre", title: "Stage Performance", img: "/jpn4qi4b0zzwpluhrdjm.jpg", width: "w-[350px] md:w-[550px]" },
];

export default function PortfolioGrid() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Replicate array to create a functionally infinite manual scroll track
  const carouselItems = [...projects, ...projects, ...projects, ...projects, ...projects, ...projects];

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: window.innerWidth > 768 ? -500 : -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: window.innerWidth > 768 ? 500 : 320, behavior: 'smooth' });
    }
  };

  return (
    <section id="portfolio" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-12 mb-16 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-black"
        >
          Selected Work
        </motion.h2>
      </div>

      <div className="relative w-full flex items-center group">
        {/* Navigation Arrows */}
        <button 
          onClick={scrollLeft}
          className="absolute left-2 md:left-8 z-20 p-3 md:p-4 bg-white/90 backdrop-blur-sm rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110 text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-black"
          aria-label="Scroll left"
        >
          <ChevronLeft className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <button 
          onClick={scrollRight}
          className="absolute right-2 md:right-8 z-20 p-3 md:p-4 bg-white/90 backdrop-blur-sm rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-all hover:scale-110 text-brand-black focus:outline-none focus:ring-2 focus:ring-brand-black"
          aria-label="Scroll right"
        >
          <ChevronRight className="w-5 h-5 md:w-6 md:h-6" />
        </button>

        <div 
          ref={scrollRef}
          className="flex gap-4 md:gap-8 w-full overflow-x-auto px-4 md:px-12 items-center snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] scroll-smooth"
        >
          {carouselItems.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className={`${project.width} h-[400px] md:h-[600px] shrink-0 relative overflow-hidden bg-brand-beige snap-center cursor-pointer`}
              onClick={() => setSelectedImg(project.img)}
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover object-center pointer-events-none"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Fullscreen Gallery Modal */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-12"
            onClick={() => setSelectedImg(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
              onClick={() => setSelectedImg(null)}
            >
              <X size={32} strokeWidth={1} />
            </button>
            <motion.img 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={selectedImg} 
              className="max-w-full max-h-full object-contain"
              alt="Fullscreen view"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
