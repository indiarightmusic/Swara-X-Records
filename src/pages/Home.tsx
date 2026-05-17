import React from 'react';
import { motion } from 'motion/react';
import { Music, Youtube, Play, Instagram, Globe, BarChart3, CheckCircle2, Phone } from 'lucide-react';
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

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 items-center gap-12 md:gap-16 lg:gap-32 relative z-10">
          <div className="text-center lg:text-left flex flex-col items-center lg:items-start lg:pr-10">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="flex items-center justify-center lg:justify-start gap-4 mb-8 md:mb-12 w-full"
            >
              <div className="h-[1px] w-6 md:w-16 bg-gradient-to-r from-pink-600 to-transparent"></div>
              <span className="text-pink-500 font-black tracking-[0.1em] md:tracking-[0.2em] text-[8px] md:text-[11px] uppercase bg-pink-500/10 px-3 md:px-4 py-1.5 rounded-full border border-pink-500/20 backdrop-blur-sm whitespace-nowrap">FREE MUSIC DISTRIBUTION</span>
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
              className="text-5xl sm:text-6xl md:text-7xl lg:text-[90px] xl:text-[105px] font-black mb-10 md:mb-14 leading-[0.8] sm:leading-[0.85] tracking-tighter uppercase italic w-full text-center lg:text-left flex flex-col items-center lg:items-start"
            >
              <div className="w-full flex justify-center lg:justify-start mb-2 sm:mb-4 lg:mb-6">
                <div className="relative group">
                  <span className="relative z-10 inline-block text-8xl sm:text-9xl lg:text-[150px] font-black text-white uppercase italic leading-none drop-shadow-[0_10px_10px_rgba(0,0,0,0.5)]">
                    FREE
                  </span>
                  <div className="absolute -inset-4 sm:inset-6 bg-gradient-to-tr from-pink-600/40 to-purple-600/40 blur-2xl sm:blur-3xl rounded-full -z-10 animate-pulse"></div>
                  <motion.div 
                    initial={{ rotate: 6 }}
                    whileHover={{ scale: 1.1, rotate: 0 }}
                    className="absolute -bottom-1 -right-4 sm:-right-8 md:-right-12 bg-pink-500 text-white text-[8px] md:text-[11px] font-black px-2 py-0.5 md:px-5 md:py-2 rounded-md sm:rounded-lg shadow-2xl border border-white/20 uppercase tracking-widest z-20"
                  >
                    Forever
                  </motion.div>
                </div>
              </div>
              
              <div className="flex flex-col gap-1 lg:gap-3">
                <span className="inline-block text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.3)] md:[-webkit-text-stroke:2px_rgba(255,255,255,0.3)] opacity-80">GLOBAL</span>
                <div className="flex items-center justify-center lg:justify-start gap-4">
                  <span className="text-white">MUSIC</span>
                  <div className="h-[6px] md:h-[12px] w-20 md:w-40 bg-white/5 rounded-full relative overflow-hidden border border-white/10 mt-1">
                    <motion.div 
                      animate={{ x: ['-100%', '100%'] }}
                      transition={{ duration: 2.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-pink-500 to-transparent w-1/2"
                    />
                  </div>
                </div>
                <span className="text-pink-500 relative inline-block">
                  DISTRIBUTION
                  <motion.span 
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="absolute -bottom-1 md:-bottom-4 left-0 w-full h-1 md:h-2 bg-pink-600/60 rounded-full blur-[2px] origin-left"
                  />
                  <div className="absolute -top-8 md:-top-12 -right-8 md:-right-12 w-14 md:w-20 h-14 md:h-20 flex items-center justify-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                      className="w-full h-full border border-dashed border-pink-500/20 rounded-full flex items-center justify-center p-1 md:p-2"
                    >
                       <span className="text-[6px] md:text-[8px] font-black text-pink-500/40 uppercase tracking-tighter text-center">SWARA X • DISTRIBUTION •</span>
                    </motion.div>
                  </div>
                </span>
              </div>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
              className="text-slate-400 text-xs sm:text-sm md:text-base max-w-lg mb-12 md:mb-16 leading-relaxed mx-auto lg:mx-0 font-medium"
            >
              Release your tracks on Spotify, Apple Music, YouTube, and other top platforms — all while keeping full rights and 100% of your earnings.
              <br className="hidden md:block" />
              Join the new generation of independent artists with professional distribution and real-time analytics.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
              className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-8 w-full"
            >
              <div className="relative group flex justify-center lg:justify-start">
                <div className="absolute -inset-1 bg-gradient-to-r from-pink-600 to-purple-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <motion.a 
                  href="tel:+919576314550" 
                  className="relative bg-white text-black hover:bg-black hover:text-white px-5 py-2.5 sm:px-10 sm:py-5 rounded-xl sm:rounded-2xl flex items-center justify-center gap-2 sm:gap-3 font-black text-[8px] sm:text-base shadow-2xl w-fit text-center transition-all duration-500 border border-white/20 uppercase tracking-[0.15em] sm:tracking-[0.2em]"
                >
                  <span>CALL NOW</span>
                  <Phone size={10} className="sm:w-[18px] sm:h-[18px]" />
                </motion.a>
              </div>

              <div className="flex items-center justify-center gap-2 sm:gap-3 px-3 py-2 sm:px-6 sm:py-4 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl">
                <div className="flex -space-x-2 sm:-space-x-2.5">
                   {[7, 8, 9].map(i => (
                     <div key={i} className="w-6 h-6 sm:w-10 sm:h-10 rounded-full border-2 border-[#05010a] bg-slate-700 overflow-hidden shadow-lg">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} alt="User" referrerPolicy="no-referrer" />
                     </div>
                   ))}
                </div>
                <div className="h-5 sm:h-8 w-px bg-white/10 mx-0.5 sm:mx-2"></div>
                <div className="text-[8px] sm:text-[11px] font-bold text-white/50 leading-tight uppercase tracking-[0.1em] sm:tracking-[0.2em]">
                  <span className="text-white block">5k+ Artists</span>
                  Global Trust
                </div>
              </div>
            </motion.div>
          </div>

          <div className="hidden lg:flex items-center justify-end relative min-h-[650px] w-full">
            {/* Background dynamic glow */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[500px] bg-gradient-to-r from-pink-500/20 via-purple-500/20 to-blue-500/20 blur-[140px] rounded-full animate-pulse"></div>
            
            <div className="relative w-full max-w-[500px]">
              {/* Dynamic Floating Store Badges */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -left-8 z-30 bg-black/60 backdrop-blur-xl border border-white/20 p-4 rounded-2xl flex items-center gap-3 shadow-2xl"
              >
                <div className="w-10 h-10 bg-[#1DB954] rounded-xl flex items-center justify-center shadow-lg shadow-[#1DB954]/20">
                  <Play size={18} className="text-white fill-white" />
                </div>
                <div>
                  <div className="text-white font-black text-xs italic uppercase">Trending Now</div>
                  <div className="text-pink-500 text-[10px] font-bold">Spotify Global</div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-6 -right-4 z-30 bg-white/10 backdrop-blur-2xl border border-white/20 px-5 py-4 rounded-full flex items-center gap-4 shadow-2xl"
              >
                <div className="flex -space-x-3">
                  {[4, 5, 6].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-black bg-slate-800 overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=fans${i}`} alt="Fan" referrerPolicy="no-referrer" />
                    </div>
                  ))}
                </div>
                <div className="text-white font-black text-[10px] uppercase tracking-widest whitespace-nowrap">New Fans +1.2k</div>
              </motion.div>

              {/* Main Dashboard Card */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="bg-gradient-to-br from-[#111]/90 to-[#000]/95 backdrop-blur-3xl border border-white/10 rounded-[3rem] p-10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] relative overflow-hidden group"
              >
                {/* Decorative Internal Glow */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-pink-600/10 blur-[80px] group-hover:bg-pink-600/20 transition-all duration-700"></div>

                <div className="flex justify-between items-start mb-12">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                       <span className="w-2 h-2 rounded-full bg-pink-500 animate-ping"></span>
                       <span className="text-pink-500 font-bold text-[10px] uppercase tracking-[0.4em]">Live Revenue Stream</span>
                    </div>
                    <h3 className="text-3xl font-black text-white italic uppercase tracking-tighter">SWARA X <span className="text-pink-500">PRO</span></h3>
                  </div>
                  <motion.div 
                    whileHover={{ rotate: 90 }}
                    className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center cursor-pointer hover:bg-white/10"
                  >
                    <BarChart3 className="text-white" size={24} />
                  </motion.div>
                </div>

                <div className="grid grid-cols-12 gap-2 items-end h-44 mb-10 px-2">
                  {[60, 40, 80, 50, 100, 70, 90, 60, 85, 110, 75, 95, 65, 80, 100].map((h, i) => (
                    <motion.div 
                      key={i}
                      initial={{ height: 0 }}
                      animate={{ height: `${(h/110) * 100}%` }}
                      transition={{ duration: 1.5, delay: 0.5 + (i * 0.05), ease: [0.33, 1, 0.68, 1] }}
                      className={`col-span-1 min-w-[4px] rounded-t-full transition-all duration-500 ${i === 9 ? 'bg-pink-500 shadow-[0_0_20px_rgba(236,72,153,0.5)]' : 'bg-white/10 group-hover:bg-white/20'}`}
                    />
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-8 pt-8 border-t border-white/5">
                  <div className="flex flex-col gap-1">
                    <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Global Payout</span>
                    <span className="text-2xl md:text-3xl font-black text-white italic tracking-tighter">$12,450.00</span>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-white/40 text-[10px] font-black uppercase tracking-widest">Active Contracts</span>
                    <div className="flex gap-1">
                       {[Globe, Music, Youtube].map((Icon, i) => (
                         <div key={i} className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/10 text-white/60">
                           <Icon size={14} />
                         </div>
                       ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating Stat Pills */}
              <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.8 }}
                className="absolute top-1/4 -right-20 bg-gradient-to-r from-blue-600 to-indigo-600 p-5 rounded-[2rem] shadow-2xl border border-white/20 hidden xl:block"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <CheckCircle2 className="text-white" size={20} />
                  </div>
                  <div className="pr-4">
                    <div className="text-white/80 text-[10px] font-bold uppercase">Identity</div>
                    <div className="text-white font-black text-sm italic">VERIFIED</div>
                  </div>
                </div>
              </motion.div>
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
