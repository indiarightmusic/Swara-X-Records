import React from 'react';
import { motion } from 'motion/react';
import { Music, Youtube, Play, Instagram } from 'lucide-react';
import About from './About';
import Services from './Services';
import Features from './Features';
import Faq from './Faq';
import ProvidedBy from './ProvidedBy';
import Contact from './Contact';

function StoreBrand({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="text-xl md:text-2xl font-black tracking-tighter italic uppercase">{name}</span>
    </div>
  );
}

export default function Home() {
  return (
    <div>
      <section className="relative pt-32 md:pt-40 lg:pt-48 pb-20 px-4 min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0 scale-105">
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-30 grayscale-[0.8]"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-singer-performing-on-stage-at-a-concert-40011-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#05010a] via-transparent to-[#05010a]"></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 items-center gap-12 md:gap-16 lg:gap-20 relative z-10">
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex items-center justify-center lg:justify-start gap-3 mb-6 md:mb-8 w-full"
            >
              <div className="hidden lg:block h-[2px] w-8 md:w-12 bg-pink-600"></div>
              <span className="text-pink-500 font-black tracking-[0.5em] text-[10px] uppercase">Official Artist Distribution Portal</span>
              <div className="hidden lg:block h-[2px] w-8 md:w-12 bg-pink-600"></div>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[85px] font-black mb-6 md:mb-8 leading-[0.9] tracking-tighter uppercase italic w-full text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <div className="w-full max-w-[500px] flex justify-center mb-2 lg:mb-4">
                <span 
                  className="inline-block text-7xl sm:text-8xl md:text-9xl lg:text-[130px] font-black text-white uppercase italic"
                  style={{ textShadow: "0 0 30px rgba(219,39,119,0.8), 0 0 60px rgba(219,39,119,0.5)" }}
                >
                  FREE
                </span>
              </div>
              GLOBAL MUSIC <br />
              <span className="text-pink-500">DISTRIBUTION</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="text-slate-400 text-sm md:text-base max-w-lg mb-10 md:mb-12 leading-relaxed"
            >
              Release your tracks on Spotify, Apple Music, YouTube, and other top platforms — all while keeping full rights and 100% of your earnings.
              <br className="hidden md:block" />
              No hidden fees, no middlemen — just pure creative control and global reach. Whether you’re an emerging artist or an established name, we empower you to grow your audience, monetize your music, and stay truly independent.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="flex justify-center lg:justify-start w-full max-w-[500px]"
            >
              <motion.a 
                href="tel:+917488846972" 
                animate={{ 
                  scale: [1, 1.05, 1],
                  boxShadow: [
                    "0px 0px 0px 0px rgba(255,255,255,0.4)",
                    "0px 0px 0px 15px rgba(255,255,255,0)",
                    "0px 0px 0px 0px rgba(255,255,255,0)"
                  ]
                }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="bg-white text-black px-12 py-5 rounded-2xl flex items-center justify-center gap-2 font-black text-sm lg:text-base shadow-xl w-full sm:w-auto text-center"
              >
                CALL NOW
              </motion.a>
            </motion.div>
          </div>

          <div className="hidden lg:block relative h-[500px]">
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 z-20 opacity-50 hover:opacity-100 transition-opacity duration-500"
            >
              {[
                { 
                  icon: (
                    <div className="flex flex-col gap-1 items-center justify-center transform -rotate-12 w-6 h-6">
                      <div className="w-5 h-1 bg-black rounded-full mb-px"></div>
                      <div className="w-4 h-[3px] bg-black rounded-full mb-px"></div>
                      <div className="w-3 h-[2px] bg-black rounded-full"></div>
                    </div>
                  ), 
                  color: "bg-[#1DB954]", label: "Spotify" 
                },
                { icon: <Music size={20} className="text-white fill-white" />, color: "bg-[#FA243C]", label: "Apple Music" },
                { 
                  icon: (
                    <div className="w-6 h-6 bg-[#FF0000] rounded-full flex items-center justify-center shadow-inner">
                      <Play size={10} className="text-white fill-white ml-[1px]" />
                    </div>
                  ), 
                  color: "bg-white", label: "YouTube" 
                },
                { 
                  icon: (
                    <div className="flex flex-col items-center justify-center w-6 h-6">
                      <div className="flex items-end gap-[1.5px] mt-1">
                        <div className="w-1 h-2 bg-[#FF0000]"></div>
                        <div className="w-1 h-3 bg-[#FF9900]"></div>
                        <div className="w-1 h-4 bg-[#00FF00]"></div>
                        <div className="w-1 h-2.5 bg-[#00FFFF]"></div>
                      </div>
                    </div>
                  ), 
                  color: "bg-[#121216]", label: "Deezer" 
                },
                { 
                  icon: (
                     <div className="flex flex-col items-center justify-center w-6 h-6">
                        <span className="text-[10px] font-black text-white leading-none mt-2">music</span>
                        <svg viewBox="0 0 100 30" className="w-[18px] fill-[#00a8e1] -mt-[2px]"><path d="M10,10 Q50,30 90,10 L85,5 Q50,23 15,5 Z" /></svg>
                     </div>
                  ), 
                  color: "bg-[#4a0bd1]", label: "Amazon" 
                },
                { 
                  icon: (
                    <div className="grid grid-cols-3 gap-[2px] rotate-45 transform w-5 h-5 place-content-center">
                      <div className="w-1.5 h-1.5 bg-white"></div>
                      <div className="w-1.5 h-1.5 bg-white"></div>
                      <div className="w-1.5 h-1.5 bg-white"></div>
                      <div className="w-1.5 h-1.5 bg-white col-start-2"></div>
                    </div>
                  ),
                  color: "bg-[#111111]", label: "Tidal" 
                },
                { icon: <div className="w-6 h-6 flex items-center justify-center"><span className="font-black text-white text-base leading-none">S</span></div>, color: "bg-[#00C7F2]", label: "Saavn" },
                { icon: <Music size={20} className="text-white" />, color: "bg-[#ed3237]", label: "Wynk" },
                { icon: <Instagram size={20} className="text-white" />, color: "bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]", label: "Instagram" },
                { icon: <div className="w-6 h-6 flex items-center justify-center"><span className="font-black text-white text-base leading-none italic pr-1">R</span></div>, color: "bg-[#000000]", label: "Resso" },
              ].map((item, i, arr) => {
                const angle = (i * 360) / arr.length;
                return (
                  <div
                    key={i}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `translate(-50%, -50%) rotate(${angle}deg) translate(0, -180px)`,
                    }}
                  >
                    <motion.div
                      animate={{ rotate: -360 }}
                      transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                      style={{ transformOrigin: 'center center' }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.25, rotate: 5 }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="flex flex-col items-center gap-2 cursor-pointer group"
                      >
                        <div className={`p-4 rounded-2xl ${item.color} bg-opacity-30 backdrop-blur-md border border-white/20 shadow-2xl flex items-center justify-center group-hover:bg-opacity-80 transition-all`}>
                          <div className="text-white scale-125">{item.icon}</div>
                        </div>
                      </motion.div>
                    </motion.div>
                  </div>
                );
              })}
            </motion.div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-yellow-600/5 rounded-full flex items-center justify-center border border-white/5 animate-pulse z-10">
              <div className="w-56 h-56 bg-pink-600/10 rounded-full flex items-center justify-center backdrop-blur-3xl border border-white/10">
                <Music size={100} className="text-pink-400 opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-[#05010a] via-pink-950/10 to-transparent border-y border-white/5 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-7xl mx-auto px-4 text-center"
        >
          <span className="text-pink-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block tracking-widest">DIGITAL DISTRIBUTION NETWORK</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight italic">Distribute your songs globally</h2>
          <p className="text-slate-500 max-w-3xl mx-auto mb-16 text-sm md:text-base font-medium">
            Join thousands of artists distributed via SWARA X RECORDS and take control of your musical career.
          </p>
          <div className="flex overflow-hidden py-4 fade-edges">
            <div className="flex space-x-12 md:space-x-20 animate-infinite-scroll items-center opacity-40">
              <StoreBrand name="DEEZER" />
              <StoreBrand name="SPOTIFY" />
              <StoreBrand name="APPLE MUSIC" />
              <StoreBrand name="JIOSAAVN" />
              <StoreBrand name="AMAZON" />
              <StoreBrand name="DEEZER" />
              <StoreBrand name="SPOTIFY" />
              <StoreBrand name="APPLE MUSIC" />
              <StoreBrand name="JIOSAAVN" />
              <StoreBrand name="AMAZON" />
            </div>
          </div>
        </motion.div>
      </section>

      <About />
      <Services />
      <Features />
      <Faq />
      <ProvidedBy />
      <Contact />
    </div>
  );
}
