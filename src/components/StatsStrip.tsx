import { motion } from 'framer-motion';

export default function StatsStrip() {
  const stats = [
    "Oran Based",
    "4 Years Experience",
    "Fashion & Film",
    "160 cm",
    "100K TikTok Audience",
    "Available Worldwide"
  ];

  return (
    <section className="w-full border-y border-zinc-200 bg-white text-brand-black overflow-hidden py-4 md:py-6">
      <div className="w-full px-4 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 md:gap-x-8 max-w-7xl mx-auto"
        >
          {stats.map((stat, index) => (
            <div key={index} className="flex items-center">
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-widest text-zinc-600 whitespace-nowrap whitespace-normal text-center">
                {stat}
              </span>
              {index !== stats.length - 1 && (
                <span className="hidden md:inline-block w-px h-4 bg-zinc-300 mx-4 md:mx-8"></span>
              )}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
