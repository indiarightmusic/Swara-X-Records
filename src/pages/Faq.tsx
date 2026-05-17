import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Music, Play, Layers } from 'lucide-react';

const faqs = [
  { q: "What services do you offer?", a: "We provide comprehensive music distribution, YouTube CMS, copyright protection, artist management, and CRBT (Hello Tunes) services." },
  { q: "What industries do you specialize in?", a: "We specialize solely in the music and entertainment industry, particularly focusing on independent artists and regional labels." },
  { q: "Do you work with international clients?", a: "Yes, we distribute music globally and work with artists and labels worldwide." },
  { q: "Can I see examples of your previous work?", a: "We manage catalogs for numerous top regional and independent artists. Please reach out to our team for specific case studies." },
  { q: "Do You Offer Support?", a: "Absolutely. We provide dedicated support to all our artists to help resolve claims, manage channels, and optimize revenue." },
  { q: "Do I have the option to choose which platforms my music is released on?", a: "Yes, you have full control over the platforms where your music is distributed." },
  { q: "What are the payment methods for receiving revenue?", a: "We pay out earnings via Bank Transfer, UPI, and PayPal depending on your location and preference." },
];

function FaqItem({ number, question, answer }: { number: string, question: string, answer: string }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="border-b border-white/10 py-6 group">
      <button className="flex w-full items-center justify-between gap-4 focus:outline-none" onClick={() => setIsOpen(!isOpen)}>
        <div className="flex flex-col lg:flex-row gap-1 lg:gap-4 lg:items-center text-center lg:text-left w-full lg:w-auto">
          <span className="text-pink-500/60 font-mono text-[10px] sm:text-xs lg:text-sm uppercase tracking-[0.2em]">{number} . Question</span>
          <span className="text-white text-sm md:text-base font-bold group-hover:text-pink-500 transition-colors uppercase tracking-tight italic">{question}</span>
        </div>
        <motion.div animate={{ rotate: isOpen ? 90 : 0 }} className="flex-shrink-0">
          <ArrowRight size={18} className="text-white/50 group-hover:text-pink-500 transition-colors" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="pt-4 pb-2 text-slate-400 text-sm md:text-base lg:pl-[2.25rem] leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AppIconBox({ color, icon, label }: { color: string, icon: React.ReactNode, label?: React.ReactNode }) {
  return (
    <div className={`w-11 h-11 sm:w-20 sm:h-20 md:w-14 md:h-14 rounded-lg sm:rounded-2xl md:rounded-xl ${color} flex flex-col items-center justify-center shadow-xl overflow-hidden relative group transition-transform hover:scale-105 flex-shrink-0`}>
      <div className="transform scale-[0.5] sm:scale-75 md:scale-[0.6] flex items-center justify-center">
        {icon}
      </div>
      {label && <div className="mt-1 hidden md:hidden whitespace-nowrap">{label}</div>}
    </div>
  );
}

export default function Faq() {
  return (
    <section id="faq" className="pt-6 pb-20 md:py-32 px-4 relative z-10 flex-1 overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[150px] pointer-events-none -translate-y-1/2"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
          <div className="lg:w-4/12 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex px-8 md:px-10 py-2.5 rounded-[40px] border border-white/20 bg-white/5 backdrop-blur-md mb-8 lg:mb-12 shadow-lg leading-none"
            >
              <span className="text-sm font-bold text-white uppercase tracking-widest">Faq</span>
            </motion.div>
            
            <div className="mb-10 lg:mb-16">
               <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white italic leading-tight uppercase mb-6">
                Frequently <br />
                <span className="text-pink-500">Asked</span> <br />
                Questions
               </h2>
               <p className="text-slate-400 text-sm leading-relaxed max-w-xs mx-auto lg:mx-0">
                 Find answers to common questions about music distribution and our services.
               </p>
            </div>

            {/* Desktop Icons */}
            <div className="hidden lg:block w-full">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex flex-nowrap gap-2"
              >
                <AppIconBox 
                  color="bg-[#FA243C]" 
                  icon={<Music size={48} className="text-white fill-white" />} 
                />
                <AppIconBox 
                  color="bg-[#1DB954]" 
                  icon={
                    <div className="flex flex-col gap-2 items-center justify-center transform -rotate-12">
                      <div className="w-12 h-2.5 bg-black rounded-full mb-1"></div>
                      <div className="w-10 h-2 bg-black rounded-full mb-1"></div>
                      <div className="w-8 h-1.5 bg-black rounded-full"></div>
                    </div>
                  } 
                />
                <AppIconBox 
                  color="bg-[#121216]" 
                  icon={
                    <div className="flex flex-col items-center justify-center h-full w-full">
                      <div className="flex items-end gap-[3px] mb-2">
                        <div className="w-2.5 h-4 bg-[#FF0000]"></div>
                        <div className="w-2.5 h-6 bg-[#FF9900]"></div>
                        <div className="w-2.5 h-8 bg-[#00FF00]"></div>
                        <div className="w-2.5 h-5 bg-[#00FFFF]"></div>
                      </div>
                    </div>
                  }
                  label={<span className="text-white font-black tracking-tight text-sm">deezer</span>}
                />
                <AppIconBox 
                  color="bg-white" 
                  icon={
                    <div className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center shadow-inner">
                      <Play size={24} className="text-white fill-white ml-1" />
                    </div>
                  } 
                />
                <AppIconBox 
                  color="bg-[#111111]" 
                  icon={
                    <div className="grid grid-cols-3 gap-1.5 rotate-45 transform scale-125">
                      <div className="w-2.5 h-2.5 bg-white"></div>
                      <div className="w-2.5 h-2.5 bg-white"></div>
                      <div className="w-2.5 h-2.5 bg-white"></div>
                      <div className="w-2.5 h-2.5 bg-white col-start-2"></div>
                    </div>
                  } 
                />
                <AppIconBox 
                  color="bg-[#4a0bd1]" 
                  icon={
                     <div className="flex flex-col items-center justify-center mt-3">
                        <span className="text-3xl font-black text-white px-2">music</span>
                        <svg viewBox="0 0 100 30" className="w-16 fill-[#00a8e1] -mt-1"><path d="M10,10 Q50,30 90,10 L85,5 Q50,23 15,5 Z" /></svg>
                     </div>
                  } 
                />
              </motion.div>
            </div>
          </div>
  
          {/* Right Column - Questions */}
          <div className="lg:w-8/12 flex flex-col w-full">
            <div className="flex flex-col w-full text-center lg:text-left">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="w-full"
                >
                  <FaqItem
                    number={`0${index + 1}`}
                    question={faq.q}
                    answer={faq.a}
                  />
                </motion.div>
              ))}
            </div>
            
            {/* Mobile Icons */}
            <div className="lg:hidden mt-12">
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="flex flex-row flex-nowrap justify-center gap-2 overflow-x-auto pb-4 no-scrollbar px-2"
              >
                {/* Apple Music */}
                <AppIconBox 
                  color="bg-[#FA243C]" 
                  icon={<Music size={48} className="text-white fill-white" />} 
                />
                {/* Spotify */}
                <AppIconBox 
                  color="bg-[#1DB954]" 
                  icon={
                    <div className="flex flex-col gap-2 items-center justify-center transform -rotate-12">
                      <div className="w-12 h-2.5 bg-black rounded-full mb-1"></div>
                      <div className="w-10 h-2 bg-black rounded-full mb-1"></div>
                      <div className="w-8 h-1.5 bg-black rounded-full"></div>
                    </div>
                  } 
                />
                {/* Deezer */}
                <AppIconBox 
                  color="bg-[#121216]" 
                  icon={
                    <div className="flex flex-col items-center justify-center h-full w-full">
                      <div className="flex items-end gap-[3px] mb-2">
                        <div className="w-2.5 h-4 bg-[#FF0000]"></div>
                        <div className="w-2.5 h-6 bg-[#FF9900]"></div>
                        <div className="w-2.5 h-8 bg-[#00FF00]"></div>
                        <div className="w-2.5 h-5 bg-[#00FFFF]"></div>
                      </div>
                    </div>
                  }
                  label={<span className="text-white font-black tracking-tight text-sm">deezer</span>}
                />
                {/* Youtube Music */}
                <AppIconBox 
                  color="bg-white" 
                  icon={
                    <div className="w-16 h-16 bg-[#FF0000] rounded-full flex items-center justify-center shadow-inner">
                      <Play size={24} className="text-white fill-white ml-1" />
                    </div>
                  } 
                />
                {/* Tidal */}
                <AppIconBox 
                  color="bg-[#111111]" 
                  icon={
                    <div className="grid grid-cols-3 gap-1.5 rotate-45 transform scale-125">
                      <div className="w-2.5 h-2.5 bg-white"></div>
                      <div className="w-2.5 h-2.5 bg-white"></div>
                      <div className="w-2.5 h-2.5 bg-white"></div>
                      <div className="w-2.5 h-2.5 bg-white col-start-2"></div>
                    </div>
                  } 
                />
                {/* Amazon Music */}
                <AppIconBox 
                  color="bg-[#4a0bd1]" 
                  icon={
                     <div className="flex flex-col items-center justify-center mt-3">
                        <span className="text-3xl font-black text-white px-2">music</span>
                        <svg viewBox="0 0 100 30" className="w-16 fill-[#00a8e1] -mt-1"><path d="M10,10 Q50,30 90,10 L85,5 Q50,23 15,5 Z" /></svg>
                     </div>
                  } 
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
