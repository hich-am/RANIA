import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const projects = [
  { id: 1, category: "Fashion", title: "Vogue Editorial", img: "/jpn4qi4b0zzwpluhrdjm.jpg", width: "w-[280px] md:w-[400px]" },
  { id: 2, category: "Beauty", title: "Skincare Campaign", img: "/kwszya6ifktkuz3mnmlb.jpg", width: "w-[300px] md:w-[450px]" },
  { id: 3, category: "Acting", title: "Short Film Lead", img: "/sj2s4eruv85teeltfmdp.jpg", width: "w-[350px] md:w-[500px]" },
  { id: 4, category: "Commercial", title: "Global Ad", img: "/hero.jpg", width: "w-[280px] md:w-[350px]" },
  { id: 5, category: "Theatre", title: "Stage Performance", img: "/jpn4qi4b0zzwpluhrdjm.jpg", width: "w-[380px] md:w-[550px]" },
];

export default function PortfolioGrid() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  // Replicate array to ensure a seamless infinite scrolling effect
  const carouselItems = [...projects, ...projects, ...projects];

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

      <div className="relative w-full flex overflow-hidden cursor-grab active:cursor-grabbing">
        {/*
          Moving -33.333333% shifts the container left by exactly ONE sequence of projects
          Since there are 3 sequences, looping back to 0 at this point makes it perfectly infinite 
        */}
        <motion.div 
          className="flex gap-4 md:gap-8 w-max pl-4 md:pl-8 pr-4 md:pr-8"
          animate={{ x: ["0%", "-33.333333%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {carouselItems.map((project, index) => (
            <div
              key={`${project.id}-${index}`}
              className={`${project.width} h-[400px] md:h-[600px] shrink-0 relative group overflow-hidden bg-brand-beige`}
              onClick={() => setSelectedImg(project.img)}
            >
              <img 
                src={project.img} 
                alt={project.title} 
                className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105 pointer-events-none"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6 cursor-pointer pointer-events-auto">
                <span className="font-sans text-xs uppercase tracking-[0.2em] mb-3 border border-white/30 px-3 py-1 rounded-full backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="font-serif text-2xl md:text-3xl tracking-wide opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100 text-center">
                  {project.title}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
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
