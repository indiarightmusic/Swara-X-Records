import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, CheckCircle, Music } from 'lucide-react';

export default function ProvidedBy() {
  const providers = [
    { name: 'Phonographic Digital Limited', icon: <ShieldCheck size={32} className="text-white" />, link: 'https://www.pdlindia.org/' },
    { name: 'Believe Music', icon: <Award size={32} className="text-white" />, link: 'https://www.believe.com/' },
    { name: 'RDC MEDIA', icon: <CheckCircle size={32} className="text-white" />, link: 'https://www.rdcmedia.in/' },
    { name: 'RIGHT MUSIC', icon: <Music size={32} className="text-white" />, link: 'https://www.rightmusic.in/' },
  ];

  return (
    <section id="provided-by" className="py-20 md:py-32 px-4 relative z-10 flex-1 overflow-hidden border-t border-white/5">
      <div className="max-w-6xl mx-auto text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-pink-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block">Official Partners</span>
          <h2 className="text-3xl md:text-6xl font-black tracking-tight uppercase italic text-white">Provided By</h2>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">We are proudly powered and supported by industry-leading organizations.</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {providers.map((item, index) => {
            const CardWrapper = item.link ? motion.a : motion.div;
            return (
              <CardWrapper
                key={index}
                href={item.link}
                target={item.link ? "_blank" : undefined}
                rel={item.link ? "noopener noreferrer" : undefined}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-10 rounded-[32px] bg-white/5 border border-white/10 flex flex-col items-center justify-center gap-6 group hover:bg-white/10 transition-colors backdrop-blur-sm cursor-pointer"
              >
                <div className="w-20 h-20 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-600/20 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl md:text-2xl font-black text-white uppercase text-center">{item.name}</h3>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
