import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  Menu, X, Youtube, Music, Instagram, 
  MapPin, Phone, Mail, Facebook, Twitter, Globe, ArrowRight,
  Home, Info, Zap, Star, HelpCircle, ShieldCheck, Send
} from 'lucide-react';

function NavPill({ label, path }: { label: string; path: string }) {
  const location = useLocation();
  const isActive = location.pathname === path;
  return (
    <Link to={path} className={`text-[10px] font-black tracking-widest px-4 transition-colors ${isActive ? 'text-white' : 'text-white/60 hover:text-white'}`}>
      {label}
    </Link>
  );
}

function SocialBoxIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-pink-500/20 hover:text-pink-500 hover:border-pink-500/50 hover:scale-110 transition-all cursor-pointer group">
      <div className="text-white/40 group-hover:text-pink-500 transition-colors">
        {icon}
      </div>
    </div>
  );
}

export default function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
    setIsMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen pks-gradient text-white font-sans selection:bg-pink-500/30 overflow-x-hidden selection:text-white relative">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-pink-900/10 rounded-full blur-[140px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-rose-900/10 rounded-full blur-[120px] opacity-20" />
      </div>

      <div className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col items-center gap-10 z-40 pointer-events-none opacity-20">
        <div className="w-[1px] h-20 bg-white/10"></div>
        <span className="rotate-[-90deg] text-[10px] font-black tracking-[0.5em] text-slate-500 uppercase whitespace-nowrap">ESTABLISHED 2019</span>
        <div className="w-[1px] h-20 bg-white/10"></div>
      </div>

      <nav className="fixed top-0 w-full z-50 px-4 md:px-6 py-6 md:py-8 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex flex-col cursor-pointer">
            <span className="text-2xl md:text-3xl font-black tracking-tighter leading-none text-white italic">SWARA X<sup className="text-[10px] ml-1 text-pink-500">®</sup></span>
            <span className="text-[8px] md:text-[9px] tracking-[0.4em] font-bold text-pink-500 uppercase mt-1">Records Digital</span>
          </Link>

          <div className="hidden md:flex items-center bg-white/5 backdrop-blur-md border border-white/5 rounded-full px-8 py-3 shadow-2xl">
            <NavPill label="HOME" path="/" />
            <NavPill label="ABOUT" path="/about" />
            <NavPill label="SERVICES" path="/services" />
            <NavPill label="FEATURES" path="/features" />
            <NavPill label="FAQ" path="/faq" />
            <NavPill label="PROVIDED BY" path="/provided-by" />
            <NavPill label="CONTACT" path="/contact" />
          </div>

          <div className="flex items-center gap-4">
            <a href="https://wa.me/919576314550" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 bg-pink-600 text-white px-6 md:px-10 py-3 md:py-3.5 rounded-xl font-black text-[10px] md:text-xs shadow-xl shadow-pink-600/20 hover:scale-105 transition-all uppercase tracking-widest">
              JOIN THE LABEL
            </a>
            <button className="md:hidden p-2 text-white bg-white/5 rounded-xl border border-white/10" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="md:hidden absolute top-full left-0 w-full bg-[#0b0510]/95 backdrop-blur-2xl border-y border-white/5 p-8 flex flex-col gap-0 shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-pink-600/10 rounded-full blur-[80px] -z-10 pointer-events-none" />
              
              {[
                { label: "HOME", path: "/", icon: <Home size={14} /> },
                { label: "ABOUT", path: "/about", icon: <Info size={14} /> },
                { label: "SERVICES", path: "/services", icon: <Zap size={14} /> },
                { label: "FEATURES", path: "/features", icon: <Star size={14} /> },
                { label: "FAQ", path: "/faq", icon: <HelpCircle size={14} /> },
                { label: "PROVIDED BY", path: "/provided-by", icon: <ShieldCheck size={14} /> },
                { label: "CONTACT", path: "/contact", icon: <Send size={14} /> }
              ].map((item, index) => (
                <motion.div
                  key={item.path}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link 
                    to={item.path} 
                    onClick={() => setIsMenuOpen(false)} 
                    className="flex items-center justify-between group py-4 border-b border-white/5 last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                        {item.icon}
                      </div>
                      <span className="font-black tracking-[0.2em] text-[10px] text-white/70 group-hover:text-pink-500 transition-colors uppercase">{item.label}</span>
                    </div>
                    <ArrowRight size={14} className="text-pink-500 opacity-0 group-hover:opacity-100 transition-opacity transform group-hover:translate-x-1 duration-300" />
                  </Link>
                </motion.div>
              ))}
              
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="mt-6 pt-6"
              >
                <a href="https://wa.me/919576314550" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 py-4 rounded-xl font-black text-[10px] shadow-xl shadow-pink-600/20 uppercase tracking-[0.2em]">
                  JOIN THE LABEL
                </a>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className={`w-full relative z-10 flex flex-col min-h-[calc(100vh-400px)] ${location.pathname !== '/' ? 'pt-24' : ''}`}>
        <Outlet />
      </main>

      <footer className="bg-[#0b0510] py-20 px-4 border-t border-white/5 relative z-10 overflow-hidden mt-auto">
        {/* Footer Glow Effects */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[120px] pointer-events-none -translate-y-1/2 translate-x-1/4"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px] pointer-events-none translate-y-1/2 -translate-x-1/4"></div>
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 lg:gap-12 text-center md:text-left relative z-10"
        >
          <div className="flex flex-col items-center md:items-start">
            <span className="text-3xl font-black tracking-tighter uppercase text-white italic">SWARA X <span className="text-pink-500">RECORDS<sup>®</sup></span></span>
            <p className="text-slate-400 mt-6 text-sm leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            
            <div className="flex flex-wrap gap-4 items-center justify-center md:justify-start mb-8">
              <div className="flex items-center gap-2">
                <Youtube size={32} className="text-red-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-bold leading-none text-white tracking-tight">YouTube</span>
                  <span className="text-sm font-black leading-none text-white">Certified</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                 <div className="w-8 h-8 rounded-full bg-[#1DB954] flex items-center justify-center">
                    <Music size={16} className="text-black" />
                 </div>
                 <div className="flex flex-col">
                  <span className="text-sm font-bold leading-none text-[#1DB954] tracking-tight">Spotify</span>
                  <span className="text-xs font-black leading-none text-white">Preferred Provider</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 justify-center md:justify-start">
              <SocialBoxIcon icon={<Facebook size={18} />} />
              <SocialBoxIcon icon={<Instagram size={18} />} />
              <SocialBoxIcon icon={<Twitter size={18} />} />
              <SocialBoxIcon icon={<Youtube size={18} />} />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-lg tracking-tight">Resources</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li>
                <Link to="/about" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Info size={12} />
                  </div>
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Zap size={12} />
                  </div>
                  Services
                </Link>
              </li>
              <li>
                <Link to="/contact" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Send size={12} />
                  </div>
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <HelpCircle size={12} />
                  </div>
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="/provided-by" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <ShieldCheck size={12} />
                  </div>
                  Provided By
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-lg tracking-tight">Our Services</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li>
                <Link to="/services" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Youtube size={12} />
                  </div>
                  Youtube MCN Services
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Music size={12} />
                  </div>
                  Song Distribution
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Star size={12} />
                  </div>
                  Artist Management
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Globe size={12} />
                  </div>
                  Copyright Protection
                </Link>
              </li>
              <li>
                <Link to="/services" className="flex items-center justify-center md:justify-start gap-3 group hover:text-pink-500 cursor-pointer transition-colors">
                  <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all">
                    <Zap size={12} />
                  </div>
                  CRBT & Hello Tunes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-lg tracking-tight">Contact Us</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium flex flex-col items-center md:items-start">
              <li>
                <div className="flex items-center justify-center md:justify-start gap-3 group">
                   <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all shrink-0">
                    <MapPin size={12} />
                  </div>
                  <span className="group-hover:text-pink-500 transition-colors">Laxmi Nagar New Delhi, 110092</span>
                </div>
              </li>
              <li>
                <div className="flex items-center justify-center md:justify-start gap-3 group">
                   <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all shrink-0">
                    <Mail size={12} />
                  </div>
                  <span className="group-hover:text-pink-500 transition-colors">info@swaraxrecords.com</span>
                </div>
              </li>
              <li>
                <div className="flex items-center justify-center md:justify-start gap-3 group">
                   <div className="w-6 h-6 rounded-md bg-white/5 flex items-center justify-center text-white/20 group-hover:bg-pink-500/20 group-hover:text-pink-500 transition-all shrink-0">
                    <Phone size={12} />
                  </div>
                  <span className="group-hover:text-pink-500 transition-colors">+91 9576314550</span>
                </div>
              </li>
            </ul>
            <div className="mt-6 w-full h-24 rounded-xl border border-white/10 overflow-hidden bg-white/5 opacity-80 hover:opacity-100 transition-opacity">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112036.56847040432!2d77.199026!3d28.6318538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd0000000000%3A0x2a2c16d4e13bb223!2sLaxmi%20Nagar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{border:0}} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </motion.div>
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col items-center text-slate-600 text-[10px] uppercase tracking-widest text-center"
        >
          <span className="text-center w-full">© 2026 SWARA X RECORDS. All Rights Reserved.</span>
        </motion.div>
      </footer>
    </div>
  );
}
