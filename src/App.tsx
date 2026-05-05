import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Music, 
  Youtube, 
  Globe, 
  Menu,
  X,
  MessageCircle,
  Copyright,
  Send,
  Layers,
  UserCheck,
  Headphones,
  Star,
  Instagram
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen pks-gradient text-white font-sans selection:bg-blue-500/30 overflow-x-hidden selection:text-white relative">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[140px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-900/10 rounded-full blur-[120px] opacity-20" />
      </div>

      {/* Established 2019 Label */}
      <div className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col items-center gap-10 z-40 pointer-events-none opacity-20">
        <div className="w-[1px] h-20 bg-white/10"></div>
        <span className="rotate-[-90deg] text-[10px] font-black tracking-[0.5em] text-slate-500 uppercase whitespace-nowrap">ESTABLISHED 2019</span>
        <div className="w-[1px] h-20 bg-white/10"></div>
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/917488846972" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-green-500 p-4 rounded-full shadow-2xl shadow-green-500/40 hover:scale-110 transition-transform"
      >
        <MessageCircle size={28} className="text-white" />
      </a>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-4 md:px-6 py-6 md:py-8 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-2xl md:text-3xl font-black tracking-tighter leading-none text-white italic">SWARA X<sup className="text-[10px] ml-1 text-blue-500">®</sup></span>
            <span className="text-[8px] md:text-[9px] tracking-[0.4em] font-bold text-blue-500 uppercase mt-1">Records Digital</span>
          </div>

          <div className="hidden md:flex items-center bg-white/5 backdrop-blur-md border border-white/5 rounded-full px-8 py-3 shadow-2xl">
            <NavPill label="HOME" onClick={() => scrollToSection('home')} />
            <NavPill label="ABOUT" onClick={() => scrollToSection('about')} />
            <NavPill label="SERVICES" onClick={() => scrollToSection('services')} />
            <NavPill label="FEATURES" onClick={() => scrollToSection('features-detailed')} />
            <NavPill label="CONTACT" onClick={() => scrollToSection('footer')} />
          </div>

          <div className="flex items-center gap-4">
            <a href="https://wa.me/917488846972" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 bg-blue-600 text-white px-6 md:px-10 py-3 md:py-3.5 rounded-xl font-black text-[10px] md:text-xs shadow-xl shadow-blue-600/20 hover:scale-105 transition-all uppercase tracking-widest">
              JOIN THE LABEL
            </a>
            <button className="md:hidden p-2 text-white bg-white/5 rounded-xl border border-white/10" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-3xl border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
            <button onClick={() => scrollToSection('home')} className="text-left font-black tracking-widest text-xs py-2">HOME</button>
            <button onClick={() => scrollToSection('about')} className="text-left font-black tracking-widest text-xs py-2">ABOUT</button>
            <button onClick={() => scrollToSection('services')} className="text-left font-black tracking-widest text-xs py-2">SERVICES</button>
            <button onClick={() => scrollToSection('features-detailed')} className="text-left font-black tracking-widest text-xs py-2">FEATURES</button>
            <button onClick={() => scrollToSection('footer')} className="text-left font-black tracking-widest text-xs py-2">CONTACT</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 md:pt-40 lg:pt-48 pb-20 px-4 min-h-screen flex items-center overflow-hidden">
        {/* Video Background */}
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
          <div className="text-left">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="h-[2px] w-8 md:w-12 bg-blue-600"></div>
              <span className="text-blue-500 font-black tracking-[0.5em] text-[10px] uppercase">Official Artist Distribution Portal</span>
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-black mb-6 md:mb-8 leading-[0.9] tracking-tighter uppercase italic">
              GLOBAL <br />
              <span className="text-blue-600">MUSIC</span> <br />
              NETWORK
            </h1>
            <p className="text-slate-400 text-base md:text-lg lg:text-xl max-w-lg mb-10 md:mb-12 leading-relaxed">
              Release your tracks on Spotify, Apple Music, and YouTube while keeping <span className="text-white font-bold">100% of your earnings</span> and full rights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <a 
                href="https://wa.me/917488846972" 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-2xl flex items-center justify-center gap-2 font-black text-xs md:text-sm hover:scale-105 transition-transform shadow-xl shadow-white/5"
              >
                JOIN NOW
              </a>
              <button onClick={() => scrollToSection('about')} className="bg-white/5 border border-white/10 backdrop-blur-md px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-xs md:text-sm hover:bg-white/10 transition-all">
                VIEW CATALOG
              </button>
            </div>
          </div>

          <div className="hidden lg:block relative h-[500px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 pointer-events-none">
              {[
                { icon: <Music size={24} />, color: "bg-[#1DB954]", label: "Spotify", top: '-10%', left: '10%' },
                { icon: <Music size={20} />, color: "bg-[#FA243C]", label: "Apple Music", top: '0%', left: '85%' },
                { icon: <Youtube size={26} />, color: "bg-[#FF0000]", label: "YouTube", top: '75%', left: '85%' },
                { icon: <Music size={22} />, color: "bg-[#00A8E1]", label: "Amazon", top: '85%', left: '10%' },
                { icon: <Music size={18} />, color: "bg-[#00C7F2]", label: "Saavn", top: '40%', left: '-15%' },
                { icon: <Music size={24} />, color: "bg-[#FF0000]", label: "Wynk", top: '-20%', left: '50%' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  animate={{ 
                    y: [0, -20, 20, 0],
                    x: [0, 10, -10, 0],
                    rotate: [0, 360],
                    opacity: [0.4, 0.8, 0.4]
                  }}
                  transition={{ 
                    duration: 10 + i, 
                    repeat: Infinity, 
                    ease: "linear" 
                  }}
                  className="absolute flex flex-col items-center gap-2"
                  style={{ top: item.top, left: item.left }}
                >
                  <div className={`p-3 rounded-2xl ${item.color} bg-opacity-30 backdrop-blur-md border border-white/20 shadow-2xl flex items-center justify-center`}>
                    <div className="text-white">{item.icon}</div>
                  </div>
                  <span className="text-[7px] font-black tracking-widest text-white/60 uppercase bg-black/60 px-2 py-1 rounded-full">{item.label}</span>
                </motion.div>
              ))}
            </div>

            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-yellow-600/5 rounded-full flex items-center justify-center border border-white/5 animate-pulse">
              <div className="w-56 h-56 bg-blue-600/10 rounded-full flex items-center justify-center backdrop-blur-3xl border border-white/10">
                <Music size={100} className="text-blue-400 opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Distribution (Marquee) */}
      <section className="py-24 bg-blue-950/20 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-blue-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block tracking-widest">DIGITAL DISTRIBUTION NETWORK</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight italic">Distribute your songs globally</h2>
          <p className="text-slate-500 max-w-3xl mx-auto mb-16 text-sm md:text-base font-medium">
            Join thousands of artists distributed via SWARA X RECORDS and take control of your musical career.
          </p>
          <div className="flex overflow-hidden py-4">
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
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-20 md:py-32 px-4 relative z-10 bg-black overflow-hidden">
        <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"></div>
        
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-24 items-center">
          <div className="flex flex-col items-center order-1">
            <motion.div 
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative flex flex-col items-center"
            >
              <div className="flex items-center">
                <h2 className="text-[100px] sm:text-[140px] md:text-[180px] font-black leading-[0.8] tracking-tighter text-white uppercase italic text-center">
                  SWARA<br />X
                </h2>
                <div className="mt-[-40px] md:mt-[-80px] ml-2 border-2 border-white rounded-full w-8 h-8 md:w-12 md:h-12 flex items-center justify-center shrink-0">
                  <span className="text-white text-xs md:text-sm font-bold">R</span>
                </div>
              </div>
              <div className="flex items-center gap-2 md:gap-4 mt-2 w-full">
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
                <div className="px-2 md:px-4 text-3xl sm:text-4xl md:text-7xl font-black tracking-[0.1em] text-white uppercase italic whitespace-nowrap">RECORDS</div>
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
                <div className="h-[3px] md:h-2 flex-1 bg-white"></div>
              </div>
            </motion.div>
          </div>

          <div className="flex flex-col items-center lg:items-start text-center lg:text-left order-2">
            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-[#2a2d35] border border-white/10 px-6 py-1.5 rounded-full mb-8"
            >
              <span className="text-xs font-bold tracking-widest text-white uppercase">About Us</span>
            </motion.div>

            <motion.h3 
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-4xl md:text-6xl font-bold leading-tight mb-8 text-white tracking-tight"
            >
              Your Best Trusted <br /> CMS Partner
            </motion.h3>

            <motion.div 
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-6 text-slate-400 text-base md:text-lg leading-relaxed max-w-2xl mb-12 font-medium"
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
              transition={{ duration: 0.5, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-12 w-full pt-4 border-t border-white/5"
            >
              <div className="space-y-1">
                <div className="text-5xl md:text-6xl font-bold text-white">90+</div>
                <div className="text-sm font-bold text-yellow-500 uppercase tracking-widest">Clients</div>
              </div>
              <div className="space-y-1">
                <div className="text-5xl md:text-6xl font-bold text-white">5+</div>
                <div className="text-sm font-bold text-yellow-500 uppercase tracking-widest">Years Exp.</div>
              </div>
              <div className="space-y-1">
                <div className="text-5xl md:text-6xl font-bold text-white">50k+</div>
                <div className="text-sm font-bold text-yellow-500 uppercase tracking-widest">Tracks Dist.</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="py-20 md:py-32 px-4 bg-black/40 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12 md:mb-20"
          >
            <h2 className="text-3xl md:text-6xl font-black tracking-tight uppercase">Our Services</h2>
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
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <ServiceCardImg {...service} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section id="features-detailed" className="py-20 md:py-32 px-4 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 items-center gap-12 lg:gap-20">
            <div className="space-y-12 md:space-y-16 order-2 lg:order-1">
              <FeatureItem 
                icon={<Globe size={24} className="text-black" />}
                title="Regional Expertise, Global Reach"
                desc="With deep roots in the Indian music industry, we understand regional content and help it shine on global platforms."
                align="right"
              />
              <FeatureItem 
                icon={<Layers size={24} className="text-black" />}
                title="All-in-One Digital Solution"
                desc="From music distribution to YouTube CMS, rights protection, and channel management — we handle everything under one roof."
                align="right"
              />
              <FeatureItem 
                icon={<UserCheck size={24} className="text-black" />}
                title="Official Artist Channel Unit"
                desc="We help you claim and manage your verified YouTube artist channel, boosting credibility and visibility."
                align="right"
              />
            </div>

            <div className="relative flex flex-col items-center justify-center py-6 md:py-10 order-1 lg:order-2">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[450px] h-[300px] md:h-[450px] bg-blue-600/10 rounded-full blur-[80px] md:blur-[120px] pointer-events-none"></div>
              
              <div className="mb-6 text-center z-10">
                <div className="text-[10px] md:text-xs font-bold tracking-[0.3em] text-cyan-400 uppercase mb-4">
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
                whileInView={{ opacity: 1, y: 0 }}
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
              <FeatureItem 
                icon={<Headphones size={24} className="text-black" />}
                title="Flexible & Fast Payments"
                desc="Receive your earnings through UPI, Bank Transfer, or PayPal, with no hidden charges."
                align="left"
              />
              <FeatureItem 
                icon={<Star size={24} className="text-black" />}
                title="Trusted By Top Names"
                desc="We've worked with leading artists and labels across India to boost their digital presence."
                align="left"
              />
              <FeatureItem 
                icon={<Copyright size={24} className="text-black" />}
                title="Dedicated Support"
                desc="Our team provides personalized assistance to guide you at every step — from first upload to monthly payouts."
                align="left"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="bg-black py-20 px-4 border-t border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12 text-center md:text-left">
          <div className="col-span-2 flex flex-col items-center md:items-start">
            <span className="text-2xl font-black tracking-tighter uppercase text-blue-500 italic">SWARA X RECORDS<sup>®</sup></span>
            <span className="text-[10px] tracking-[0.3em] font-bold text-slate-400 mb-6 uppercase">Records Digital</span>
            <p className="text-slate-500 max-w-sm mb-8 leading-relaxed">India's fastest growing music aggregator. Independent artists ka global platform.</p>
            <div className="flex gap-4">
              <SocialIcon icon={<Youtube size={20} />} />
              <SocialIcon icon={<Instagram size={20} />} />
              <SocialIcon icon={<Globe size={20} />} />
            </div>
          </div>
          <div>
            <h4 className="font-bold text-white mb-8">Support Center</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li className="hover:text-blue-500 cursor-pointer transition-colors">Distribution Agreement</li>
              <li className="hover:text-blue-500 cursor-pointer transition-colors">Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-white mb-8">Contact</h4>
            <ul className="space-y-4 text-slate-500 text-sm">
              <li>Laxmi Nagar New Delhi, 110092</li>
              <li>info@swaraxrecords.com</li>
              <li>+91 7488846972</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col items-center text-slate-600 text-[10px] uppercase tracking-widest text-center">
          <span className="text-center w-full">© 2026 SWARA X RECORDS. All Rights Reserved.</span>
        </div>
      </footer>
    </div>
  );
}

// Sub-components
function NavPill({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button onClick={onClick} className="text-[10px] font-black tracking-widest text-white/60 hover:text-white px-4 transition-colors">{label}</button>
  );
}

function StoreBrand({ name }: { name: string }) {
  return (
    <div className="flex items-center gap-2 whitespace-nowrap">
      <span className="text-xl md:text-2xl font-black tracking-tighter italic uppercase">{name}</span>
    </div>
  );
}

function ServiceCardImg({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="p-10 rounded-[32px] pks-card hover:border-blue-500/50 transition-all group backdrop-blur-md">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-10 border border-white/10 group-hover:bg-blue-600 group-hover:text-white transition-all">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-4 tracking-tighter uppercase leading-none italic">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

function FeatureItem({ icon, title, desc, align }: { icon: React.ReactNode; title: string; desc: string; align: 'left' | 'right' }) {
  return (
    <div className={`flex flex-col ${align === 'right' ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'} items-center text-center gap-4 group`}>
      <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-600/20 transform group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-black tracking-tight uppercase leading-tight italic">{title}</h3>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xs font-medium">{desc}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all cursor-pointer">{icon}</div>
  );
}
