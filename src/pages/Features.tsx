import React from 'react';
import { motion } from 'motion/react';
import { Globe, Layers, UserCheck, Headphones, Star, Copyright } from 'lucide-react';

function FeatureItem({ icon, title, desc, align }: { icon: React.ReactNode; title: string; desc: string; align: 'left' | 'right' }) {
  return (
    <div className={`flex flex-col ${align === 'right' ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'} items-center text-center gap-4 group`}>
      <div className="w-14 h-14 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-600/20 transform group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-black tracking-tight uppercase leading-tight italic">{title}</h3>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xs font-medium">{desc}</p>
      </div>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="pt-16 pb-8 md:py-32 px-4 relative z-10 overflow-hidden flex-1">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 items-center gap-12 lg:gap-20">
          <div className="space-y-12 md:space-y-16 order-2 lg:order-1">
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <FeatureItem 
                icon={<Globe size={24} className="text-white" />}
                title="Regional Expertise, Global Reach"
                desc="With deep roots in the Indian music industry, we understand regional content and help it shine on global platforms."
                align="right"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
              <FeatureItem 
                icon={<Layers size={24} className="text-white" />}
                title="All-in-One Digital Solution"
                desc="From music distribution to YouTube CMS, rights protection, and channel management — we handle everything under one roof."
                align="right"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
              <FeatureItem 
                icon={<UserCheck size={24} className="text-white" />}
                title="Official Artist Channel Unit"
                desc="We help you claim and manage your verified YouTube artist channel, boosting credibility and visibility."
                align="right"
              />
            </motion.div>
          </div>

          <div className="relative flex flex-col items-center justify-center py-6 md:py-10 order-1 lg:order-2">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-pink-600/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
            
            <div className="mb-6 text-center z-10">
              <div className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-pink-400 uppercase mb-4">
                Growth. Optimization. Revenue
              </div>
              <div className="flex flex-col items-center">
                <div className="flex items-center gap-3">
                  <span className="text-2xl md:text-4xl font-black tracking-tighter text-white">SWARA</span>
                  <div className="w-8 h-8 md:w-12 md:h-12 bg-white flex items-center justify-center rotate-45">
                    <span className="text-black text-xl md:text-3xl font-black -rotate-45">X</span>
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2">
                  <div className="h-[1px] w-8 bg-white/20"></div>
                  <span className="text-[10px] md:text-xs font-bold tracking-[0.5em] text-white uppercase">Distribution</span>
                  <div className="h-[1px] w-8 bg-white/20"></div>
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="relative z-10 flex items-center justify-center h-[500px] md:h-[600px] w-full max-w-[500px]"
            >
              <div className="absolute left-0 w-[180px] md:w-[220px] h-[380px] md:h-[460px] bg-[#111] border-[4px] border-[#222] rounded-[30px] md:rounded-[40px] shadow-xl overflow-hidden -translate-x-12 scale-90 opacity-40 blur-[1px]">
                <div className="p-4 pt-10 space-y-4">
                  <div className="h-4 w-2/3 bg-white/10 rounded"></div>
                  <div className="h-20 w-full bg-white/5 rounded-xl"></div>
                  <div className="space-y-2">
                    <div className="h-3 w-full bg-white/10 rounded"></div>
                    <div className="h-3 w-[80%] bg-white/10 rounded"></div>
                  </div>
                </div>
              </div>

              <div className="relative w-[240px] md:w-[280px] h-[480px] md:h-[560px] bg-white border-[6px] md:border-[8px] border-[#111] rounded-[40px] md:rounded-[50px] shadow-[0_30px_60px_-15px_rgba(0,0,0,0.5)] overflow-hidden z-20">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-32 h-6 bg-[#111] rounded-b-2xl z-30 flex items-center justify-center">
                  <div className="w-10 h-1 bg-white/10 rounded-full"></div>
                </div>
                
                <div className="h-full w-full bg-[#f8fafc] p-4 pt-10 flex flex-col gap-4 overflow-y-auto no-scrollbar">
                  <div className="text-[10px] font-bold text-slate-800 border-b border-slate-200 pb-2">
                    YouTube Channel Performance Dashboard
                  </div>
                  
                  <div className="grid grid-cols-1 gap-3">
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                      <div className="text-[7px] uppercase font-bold text-slate-400 mb-1">Total Subscribers</div>
                      <div className="text-xl font-black text-slate-900">356</div>
                    </div>
                    
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                      <div className="text-[7px] uppercase font-bold text-slate-400 mb-1">Avg. Views per Day</div>
                      <div className="text-xl font-black text-slate-900">283</div>
                    </div>
                    
                    <div className="p-3 bg-white rounded-xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
                      <div className="text-[7px] uppercase font-bold text-slate-400 mb-1">Watch Time</div>
                      <div className="text-xl font-black text-slate-900">2,505 Hours</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute right-0 w-[180px] md:w-[220px] h-[380px] md:h-[460px] bg-[#111] border-[4px] border-[#222] rounded-[30px] md:rounded-[40px] shadow-xl overflow-hidden translate-x-12 scale-90 opacity-40 blur-[1px]">
                <div className="p-4 pt-10 space-y-4">
                  <div className="h-4 w-1/2 bg-white/10 rounded"></div>
                  <div className="h-24 w-full bg-white/5 rounded-xl"></div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="h-10 bg-white/5 rounded-lg"></div>
                    <div className="h-10 bg-white/5 rounded-lg"></div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="space-y-12 md:space-y-16 order-3">
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <FeatureItem 
                icon={<Headphones size={24} className="text-white" />}
                title="Flexible & Fast Payments"
                desc="Receive your earnings through UPI, Bank Transfer, or PayPal, with no hidden charges."
                align="left"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.4 }}>
              <FeatureItem 
                icon={<Star size={24} className="text-white" />}
                title="Trusted By Top Names"
                desc="We've worked with leading artists and labels across India to boost their digital presence."
                align="left"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.6 }}>
              <FeatureItem 
                icon={<Copyright size={24} className="text-white" />}
                title="Dedicated Support"
                desc="Our team provides personalized assistance to guide you at every step — from first upload to monthly payouts."
                align="left"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
