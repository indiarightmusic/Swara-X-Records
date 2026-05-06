import React from 'react';
import { motion } from 'motion/react';
import { Youtube, Music, Copyright, UserCheck, Send, Layers } from 'lucide-react';

function ServiceCardImg({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="p-10 rounded-[32px] pks-card hover:border-pink-500/50 transition-all group backdrop-blur-md">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-10 border border-white/10 group-hover:bg-pink-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-4 tracking-tighter uppercase leading-none italic">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" className="py-20 md:py-32 px-4 bg-black/40 border-y border-white/5 relative z-10 flex-1">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-6xl font-black tracking-tight uppercase mt-12 md:mt-0">Our Services</h2>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {[
            { icon: <Youtube size={24} />, title: "Youtube Monetization Services", desc: "Maximize your earnings with our YouTube Monetization Services." },
            { icon: <Music size={24} />, title: "Song Distribution Services", desc: "Distribute your songs to Spotify, Apple Music, and YouTube." },
            { icon: <Copyright size={24} />, title: "Copyright Management", desc: "Protect your music with our Copyright Management services." },
            { icon: <UserCheck size={24} />, title: "Artist Channel Management", desc: "Get your Official Artist Channel on YouTube today." },
            { icon: <Send size={20} />, title: "Youtube Channel Growth", desc: "Grow your YouTube channel with expert SEO strategies." },
            { icon: <Layers size={24} />, title: "CMS Services", desc: "End-to-end content management services for all artists." }
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <ServiceCardImg {...service} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
