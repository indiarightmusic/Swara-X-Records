import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  Menu, X, Youtube, Music, Instagram, 
  MapPin, Phone, Mail, Facebook, Twitter, Globe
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
    <div className="w-8 h-8 bg-[#facc15] rounded flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
      {icon}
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
            <a href="https://wa.me/917488846972" target="_blank" rel="noopener noreferrer" className="hidden sm:flex items-center gap-2 bg-pink-600 text-white px-6 md:px-10 py-3 md:py-3.5 rounded-xl font-black text-[10px] md:text-xs shadow-xl shadow-pink-600/20 hover:scale-105 transition-all uppercase tracking-widest">
              JOIN THE LABEL
            </a>
            <button className="md:hidden p-2 text-white bg-white/5 rounded-xl border border-white/10" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-3xl border-b border-white/10 p-6 flex flex-col gap-6 shadow-2xl">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">HOME</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">ABOUT</Link>
            <Link to="/services" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">SERVICES</Link>
            <Link to="/features" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">FEATURES</Link>
            <Link to="/faq" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">FAQ</Link>
            <Link to="/provided-by" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">PROVIDED BY</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-left font-black tracking-widest text-xs py-2">CONTACT</Link>
          </div>
        )}
      </nav>

      <main className={`w-full relative z-10 flex flex-col min-h-[calc(100vh-400px)] ${location.pathname !== '/' ? 'pt-24' : ''}`}>
        <Outlet />
      </main>

      <footer className="bg-[#0b0510] py-20 px-4 border-t border-white/5 relative z-10 overflow-hidden mt-auto">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8 lg:gap-12 text-left"
        >
          <div className="flex flex-col items-start">
            <span className="text-3xl font-black tracking-tighter uppercase text-white italic">SWARA X <span className="text-pink-500">RECORDS<sup>®</sup></span></span>
            <p className="text-slate-400 mt-6 text-sm leading-relaxed mb-6">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo.
            </p>
            
            <div className="flex flex-wrap gap-4 items-center mb-8">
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

            <div className="flex gap-2">
              <SocialBoxIcon icon={<Facebook size={16} className="text-black" />} />
              <SocialBoxIcon icon={<Instagram size={16} className="text-black" />} />
              <SocialBoxIcon icon={<Mail size={16} className="text-black" />} />
              <SocialBoxIcon icon={<Twitter size={16} className="text-black" />} />
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-lg tracking-tight">Resources</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li><Link to="/about" className="hover:text-pink-500 cursor-pointer transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-pink-500 cursor-pointer transition-colors">Services</Link></li>
              <li><Link to="/contact" className="hover:text-pink-500 cursor-pointer transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-pink-500 cursor-pointer transition-colors">FAQs</Link></li>
              <li><Link to="/provided-by" className="hover:text-pink-500 cursor-pointer transition-colors">Provided By</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-lg tracking-tight">Our Services</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-medium">
              <li><Link to="/services" className="hover:text-pink-500 cursor-pointer transition-colors">Youtube MCN Services</Link></li>
              <li><Link to="/services" className="hover:text-pink-500 cursor-pointer transition-colors">Song Distribution</Link></li>
              <li><Link to="/services" className="hover:text-pink-500 cursor-pointer transition-colors">Artist Management</Link></li>
              <li><Link to="/services" className="hover:text-pink-500 cursor-pointer transition-colors">Copyright Protection</Link></li>
              <li><Link to="/services" className="hover:text-pink-500 cursor-pointer transition-colors">CRBT & Hello Tunes</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-6 text-lg tracking-tight">Contact Us</h4>
            <ul className="space-y-4 text-slate-300 text-sm font-bold mb-6">
              <li className="flex gap-3">
                <MapPin size={18} className="text-[#facc15] shrink-0 mt-0.5" />
                <span>Laxmi Nagar New Delhi, 110092</span>
              </li>
              <li className="flex gap-3 items-center">
                <Mail size={18} className="text-[#facc15] shrink-0" />
                <span>info@swaraxrecords.com</span>
              </li>
              <li className="flex gap-3 items-center">
                <Phone size={18} className="text-[#facc15] shrink-0" />
                <span>+91 9576314550, +91 7488846972</span>
              </li>
            </ul>
            <div className="w-full h-32 rounded border border-white/10 overflow-hidden bg-white/5">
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
