import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const projects = [
  { id: 1, category: "Fashion", title: "Vogue Editorial", img: "/jpn4qi4b0zzwpluhrdjm.jpg", colSpan: "col-span-12 md:col-span-8", aspect: "aspect-[4/5] md:aspect-[16/9]" },
  { id: 2, category: "Beauty", title: "Skincare Campaign", img: "/kwszya6ifktkuz3mnmlb.jpg", colSpan: "col-span-12 md:col-span-4", aspect: "aspect-square md:aspect-[3/4]" },
  { id: 3, category: "Acting", title: "Short Film Lead", img: "/sj2s4eruv85teeltfmdp.jpg", colSpan: "col-span-12 md:col-span-6", aspect: "aspect-[16/9] md:aspect-square" },
  { id: 4, category: "Commercial", title: "Global Ad", img: "/hero.jpg", colSpan: "col-span-12 md:col-span-6", aspect: "aspect-square md:aspect-[4/3]" },
  { id: 5, category: "Theatre", title: "Stage Performance", img: "/jpn4qi4b0zzwpluhrdjm.jpg", colSpan: "col-span-12", aspect: "aspect-[21/9]" },
];

export default function PortfolioGrid() {
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  return (
    <section id="portfolio" className="py-24 px-4 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl text-brand-black mb-16 text-center"
        >
          Selected Work
        </motion.h2>

        <div className="grid grid-cols-12 gap-4 md:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`${project.colSpan} relative group cursor-pointer overflow-hidden bg-brand-beige`}
              onClick={() => setSelectedImg(project.img)}
            >
              <div className={`${project.aspect} w-full overflow-hidden`}>
                <img 
                  src={project.img} 
                  alt={project.title} 
                  className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col items-center justify-center text-white p-6">
                <span className="font-sans text-xs uppercase tracking-[0.2em] mb-3 border border-white/30 px-3 py-1 rounded-full backdrop-blur-sm">
                  {project.category}
                </span>
                <span className="font-serif text-2xl md:text-3xl tracking-wide opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                  {project.title}
                </span>
              </div>
            </motion.div>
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
