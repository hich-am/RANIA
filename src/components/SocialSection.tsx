import { motion } from 'framer-motion';
import { Play } from 'lucide-react';

export default function SocialSection() {
  return (
    <section id="on-screen" className="bg-brand-black text-white py-24 md:py-32 px-4 md:px-12 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
        
        {/* Mockup Container */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-sm md:w-1/2 flex justify-center order-2 md:order-1"
        >
          <div className="relative w-64 h-[500px] md:w-80 md:h-[600px] rounded-[2.5rem] border-[8px] border-zinc-800 bg-zinc-900 overflow-hidden shadow-2xl">
            {/* Simple Mockup screen */}
            <img 
              src="/kwszya6ifktkuz3mnmlb.jpg" 
              alt="Video Content" 
              className="w-full h-full object-cover object-center opacity-80"
            />
            {/* Play Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center pl-1 border border-white/30">
                <Play className="text-white w-8 h-8" fill="white" />
              </div>
            </div>
            {/* Mockup UI items */}
            <div className="absolute bottom-6 left-4 right-4 text-left">
              <p className="font-sans text-sm font-semibold mb-1">@rania_rux</p>
              <p className="font-sans text-xs opacity-80">Behind the scenes on set... ✨🎬</p>
            </div>
          </div>
        </motion.div>

        {/* Text Container */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2 flex flex-col justify-center order-1 md:order-2 text-center md:text-left"
        >
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl mb-8 leading-tight">
            On Screen
          </h2>
          
          <p className="font-sans text-lg md:text-xl text-zinc-400 font-light leading-relaxed max-w-md mx-auto md:mx-0 mb-10">
            A commanding digital presence with videos reaching <strong className="text-white font-medium">20K – 400K views</strong>. Blending cinematic storytelling with high-fashion aesthetics.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-8">
            <a href="https://www.tiktok.com/@ainar_xur?_t=ZM-8tMTK4yMIyb&_r=1" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.589 6.686a4.793 4.793 0 0 1-3.77-4.245V2h-3.445v13.672a2.896 2.896 0 0 1-5.201 1.743l-.002-.001.002.001a2.895 2.895 0 0 1 3.183-4.51v-3.5a6.329 6.329 0 0 0-5.394 10.692 6.33 6.33 0 0 0 10.857-4.424V8.687a8.182 8.182 0 0 0 4.773 1.526V6.79a4.831 4.831 0 0 1-1.003-.104z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="font-sans text-xl font-medium">100K</p>
                <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest">TikTok</p>
              </div>
            </a>

            <div className="hidden sm:block w-px h-10 bg-zinc-800"></div>

            <a href="https://www.instagram.com/rania_rux/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 hover:opacity-80 transition-opacity cursor-pointer">
              <div className="w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center">
                <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </div>
              <div className="text-left">
                <p className="font-sans text-xl font-medium">16K</p>
                <p className="font-sans text-xs text-zinc-500 uppercase tracking-widest">Instagram</p>
              </div>
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
