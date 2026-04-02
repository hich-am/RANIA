import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send } from 'lucide-react';

export default function Contact() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Dummy submit
    setIsModalOpen(false);
  };

  return (
    <>
      <section id="contact" className="bg-brand-black text-white py-32 md:py-48 px-4 flex justify-center items-center text-center overflow-hidden relative">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-4xl relative z-10"
        >
          <h2 className="font-sans text-xs md:text-sm uppercase tracking-[0.3em] font-medium text-zinc-400 mb-8">
            Let's create together
          </h2>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-tight mb-12">
            AVAILABLE FOR <br />
            <span className="italic">BRAND COLLABORATIONS</span> <br />
            & ACTING PROJECTS
          </h1>
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="group relative inline-flex items-center justify-center px-8 py-4 bg-white text-brand-black overflow-hidden rounded-full transition-transform hover:scale-105"
          >
            <span className="absolute inset-0 bg-zinc-200 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.19,1,0.22,1)]" />
            <span className="relative font-sans text-sm uppercase tracking-widest font-semibold">
              Send Booking Request
            </span>
          </button>
        </motion.div>

        {/* Ambient background effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/5 rounded-full blur-3xl opacity-50 pointer-events-none" />
      </section>

      {/* Contact Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
          >
            <motion.div 
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="bg-brand-beige w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-zinc-500 hover:text-brand-black transition-colors"
              >
                <X size={24} />
              </button>

              <div className="p-8 md:p-10">
                <h3 className="font-serif text-3xl text-brand-black mb-2">Booking Request</h3>
                <p className="font-sans text-sm text-zinc-500 mb-8">Fill out the details below to discuss your project.</p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-zinc-700 mb-2">Name</label>
                    <input required type="text" className="w-full bg-transparent border-b border-zinc-300 py-2 focus:outline-none focus:border-brand-black transition-colors font-sans" placeholder="Jane Doe" />
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-zinc-700 mb-2">Email</label>
                    <input required type="email" className="w-full bg-transparent border-b border-zinc-300 py-2 focus:outline-none focus:border-brand-black transition-colors font-sans" placeholder="jane@example.com" />
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-zinc-700 mb-2">Project Type</label>
                    <select required className="w-full bg-transparent border-b border-zinc-300 py-2 focus:outline-none focus:border-brand-black transition-colors font-sans text-zinc-800 appearance-none">
                      <option value="">Select an option</option>
                      <option value="modeling">Fashion / Modeling</option>
                      <option value="acting">Acting / Theatre</option>
                      <option value="commercial">Commercial</option>
                      <option value="digital">Digital Creation / UGC</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-sans text-xs uppercase tracking-widest text-zinc-700 mb-2">Message</label>
                    <textarea required rows={4} className="w-full bg-transparent border-b border-zinc-300 py-2 focus:outline-none focus:border-brand-black transition-colors font-sans resize-none" placeholder="Tell me about your vision..."></textarea>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 bg-brand-black text-white font-sans text-sm uppercase tracking-widest mt-4 hover:bg-zinc-800 transition-colors flex items-center justify-center gap-2"
                  >
                    Send Request <Send size={16} />
                  </button>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
