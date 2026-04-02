import { motion } from 'framer-motion';

export default function About() {
  const facts = [
    { label: "Height", value: "160 cm" },
    { label: "Hair", value: "Black / Curly" },
    { label: "Eyes", value: "Brown" },
    { label: "Languages", value: "EN / FR / AR / ES" },
    { label: "Based in", value: "Algeria" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 px-4 bg-brand-beige selection:bg-brand-black selection:text-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="font-serif text-3xl md:text-5xl text-brand-black mb-10"
        >
          About
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-sans text-lg md:text-2xl text-zinc-700 font-light leading-relaxed max-w-2xl mx-auto mb-16"
        >
          An ambitious, versatile, and multi-talented creative working seamlessly across modeling, acting, theatre, and digital content creation. With a strong presence and international appeal, Rania brings a unique cinematic quality to every project.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-y-6 md:gap-x-12"
        >
          {facts.map((fact, index) => (
            <div key={index} className="flex flex-col items-center">
              <span className="font-sans text-[10px] md:text-xs uppercase tracking-[0.2em] text-zinc-400 mb-1">
                {fact.label}
              </span>
              <span className="font-serif text-lg md:text-xl text-brand-black">
                {fact.value}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
