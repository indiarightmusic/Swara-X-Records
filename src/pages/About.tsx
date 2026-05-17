import React from 'react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="pt-12 pb-6 md:py-32 px-4 relative z-10 bg-gradient-to-b from-transparent via-pink-950/10 to-black/60 overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-fuchsia-900/20 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"></div>
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-2 md:gap-24 items-center w-full">
        <div className="flex flex-col items-center order-1 lg:order-1 relative mt-16 lg:mt-0">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-[#2a2d35] border border-white/10 px-6 py-1.5 rounded-full absolute -top-12 md:-top-24 lg:-top-32"
          >
            <span className="text-[10px] md:text-xs font-bold tracking-widest text-white uppercase">About Us</span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -150 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col items-center"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-pink-500/15 rounded-full blur-[80px] -z-10 pointer-events-none"></div>
            <div className="flex flex-col items-center">
              <div className="flex items-center">
                <h2 className="text-[70px] sm:text-[100px] md:text-[140px] lg:text-[180px] font-black leading-[0.8] tracking-tighter text-white uppercase italic text-center text-shadow-xl drop-shadow-2xl">
                  SWARA<br />X
                </h2>
                <div className="mt-[-40px] md:mt-[-80px] ml-2 border-2 border-white rounded-full w-8 h-8 md:w-12 md:h-12 flex items-center justify-center shrink-0">
                  <span className="text-white text-xs md:text-sm font-bold">R</span>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-4 mt-2 w-full">
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
                <div className="px-2 md:px-4 text-3xl sm:text-4xl md:text-7xl font-black tracking-[0.1em] text-white uppercase italic whitespace-nowrap drop-shadow-2xl">RECORDS</div>
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-2 pt-0 lg:pt-0">
          <motion.h3 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold leading-tight mb-6 md:mb-8 text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-200 to-pink-500 tracking-tight"
          >
            Your Best Trusted <br /> CMS Partner
          </motion.h3>

          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="space-y-4 md:space-y-6 text-slate-400 text-sm md:text-lg leading-relaxed max-w-2xl mb-6 md:mb-12 font-medium"
          >
            <p>
              At SWARA X RECORDS, we specialize in music distribution, YouTube CMS, and artist channel 
              management — with a strong footprint in the regional music industry. Over the years, 
              we've proudly partnered with top labels and artists, helping them distribute 
              songs across all major platforms, protect their content, and grow their digital presence.
            </p>
            <p>
              From song monetization to official artist channel claims, we handle it all — professionally 
              and efficiently. Our mission is simple: empower talent with world-class digital solutions.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 sm:gap-12 w-full pt-6 border-t border-white/5"
          >
            <div className="space-y-1">
              <div className="text-3xl sm:text-5xl md:text-6xl font-black text-white italic">90+</div>
              <div className="text-[9px] sm:text-xs font-bold text-pink-500 uppercase tracking-widest">Clients</div>
            </div>
            <div className="space-y-1 border-x border-white/5">
              <div className="text-3xl sm:text-5xl md:text-6xl font-black text-white italic">5+</div>
              <div className="text-[9px] sm:text-xs font-bold text-pink-500 uppercase tracking-widest">Years Exp.</div>
            </div>
            <div className="space-y-1">
              <div className="text-3xl sm:text-5xl md:text-6xl font-black text-white italic">50k+</div>
              <div className="text-[9px] sm:text-xs font-bold text-pink-500 uppercase tracking-widest">Tracks Dist.</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
