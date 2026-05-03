import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Music, 
  Upload, 
  Trash2,
  ArrowLeft,
  BarChart3, 
  Youtube, 
  Globe, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Play, 
  LayoutDashboard, 
  Users, 
  Wallet, 
  Settings,
  Menu,
  X,
  Smartphone,
  CheckCircle2,
  MessageCircle,
  Facebook,
  Headphones,
  Star,
  PlusCircle,
  FileAudio,
  Image as ImageIcon,
  Apple,
  Instagram,
  ChevronUp,
  Copyright,
  Send,
  Layers,
  DollarSign,
  UserCheck,
  Disc,
  Mic2,
  Radio,
  LogOut,
  Bell,
  Search,
  Calendar,
  MoreVertical,
  Filter,
  Check,
  AlertCircle,
  Eye,
  EyeOff,
  UserPlus,
  LogIn,
  Camera,
  FileText,
  ShieldAlert,
  Mail,
  User,
  ArrowRight
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { auth, db, handleFirestoreError, OperationType } from './lib/firebase';
import { 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  User as FirebaseUser,
  updateProfile,
  sendEmailVerification
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  orderBy,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

interface UserData {
  uid: string;
  email: string;
  phoneNumber: string;
  displayName: string;
  role: 'user' | 'admin';
  kycStatus: 'pending' | 'verified' | 'rejected';
  aadhaarFrontUrl: string;
  aadhaarBackUrl: string;
  panUrl: string;
  headshotUrl: string;
  socialLink: string;
  createdAt: any;
}

interface Release {
  id: string;
  userId: string;
  title: string;
  artist: string;
  labelName: string;
  productionYear: string;
  genre: string;
  subgenre: string;
  format: string;
  pLine: string;
  cLine: string;
  author: string;
  composer: string;
  isrc: string;
  upc: string;
  price: string;
  explicit: boolean;
  language: string;
  secondaryType: string;
  producer: string;
  publisher: string;
  youtubeContentId: string;
  stores: string[];
  signature: string;
  signatureText?: string;
  audioMp3Url?: string;
  status: 'pending' | 'approved' | 'rejected';
  audioUrl: string; // Original URL if needed (keeping for compatibility)
  artworkUrl: string;
  streams: number;
  earnings: number;
  createdAt: any;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('landing'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [userData, setUserData] = useState<UserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (isDemoMode) return;
      setUser(user);
      if (user) {
        // Fetch user data
        try {
          const userDoc = await getDoc(doc(db, 'users', user.uid));
          if (userDoc.exists()) {
            setUserData(userDoc.data() as UserData);
          }
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      } else {
        setUserData(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  const handleLogout = async () => {
    await signOut(auth);
    setIsDemoMode(false);
    setUser(null);
    setUserData(null);
    setCurrentPage('landing');
  };

  const enterAsDemo = (role: 'admin' | 'user') => {
    setIsDemoMode(true);
    setUserData({
      uid: role === 'admin' ? 'demo-admin' : 'demo-artist',
      email: role === 'admin' ? 'admin@swaraxrecords.com' : 'artist@swaraxrecords.com',
      displayName: role === 'admin' ? 'SWARA X RECORDS Admin' : 'Artist Demo',
      phoneNumber: '9999999999',
      role: role,
      kycStatus: 'verified',
      aadhaarFrontUrl: '',
      aadhaarBackUrl: '',
      panUrl: '',
      headshotUrl: '',
      socialLink: '',
      createdAt: serverTimestamp()
    });
    setCurrentPage('dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05010a] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
          <span className="text-emerald-500 font-bold tracking-widest text-[10px] uppercase animate-pulse">Loading SWARA X RECORDS...</span>
        </div>
      </div>
    );
  }

  if (currentPage === 'dashboard' || (user && currentPage === 'landing') || (isDemoMode && currentPage === 'landing')) {
    if (userData?.role === 'admin') {
      return <AdminDashboard setPage={setCurrentPage} user={user} userData={userData} handleLogout={handleLogout} isDemoMode={isDemoMode} />;
    }
    return <UserDashboard setPage={setCurrentPage} user={user} userData={userData} handleLogout={handleLogout} isDemoMode={isDemoMode} />;
  }

  if (currentPage === 'login') {
    return <AuthPage setPage={setCurrentPage} enterAsDemo={enterAsDemo} />;
  }

  return (
    <div className="min-h-screen bg-[#05010a] text-white font-sans selection:bg-emerald-500/30 overflow-x-hidden selection:text-black relative">
      {/* Background Glows */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-900/5 rounded-full blur-[120px] opacity-30" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-900/5 rounded-full blur-[100px] opacity-30" />
      </div>

      {/* Established 2019 Label - Simplified */}
      <div className="hidden lg:flex fixed left-4 top-1/2 -translate-y-1/2 flex-col items-center gap-10 z-40 pointer-events-none opacity-20">
        <div className="w-[1px] h-20 bg-white/10"></div>
        <span className="rotate-[-90deg] text-[10px] font-black tracking-[0.5em] text-slate-500 uppercase whitespace-nowrap">ESTABLISHED 2019</span>
        <div className="w-[1px] h-20 bg-white/10"></div>
      </div>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/919876543210" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-[100] bg-green-500 p-4 rounded-full shadow-2xl shadow-green-500/40 hover:scale-110 transition-transform"
      >
        <MessageCircle size={28} className="text-white" />
      </a>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-4 md:px-6 py-6 md:py-8 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex flex-col cursor-pointer" onClick={() => setCurrentPage('landing')}>
            <span className="text-2xl md:text-3xl font-black tracking-tighter leading-none text-white">SWARA X<sup className="text-[10px] ml-1">®</sup></span>
            <span className="text-[8px] md:text-[9px] tracking-[0.4em] font-bold text-slate-500 uppercase mt-1">Records Digital</span>
          </div>

          <div className="hidden md:flex items-center bg-white/5 backdrop-blur-md border border-white/10 rounded-full px-8 py-3 shadow-2xl">
            <NavPill label="HOME" onClick={() => scrollToSection('home')} />
            <NavPill label="ABOUT" onClick={() => scrollToSection('about')} />
            <NavPill label="SERVICES" onClick={() => scrollToSection('services')} />
            <NavPill label="FEATURES" onClick={() => scrollToSection('features-detailed')} />
            <NavPill label="CONTACT" onClick={() => scrollToSection('footer')} />
          </div>

          <div className="flex items-center gap-4">
            <button className="hidden sm:flex items-center gap-2 bg-emerald-500 text-black px-6 md:px-8 py-2.5 md:py-3 rounded-full font-black text-[10px] md:text-xs shadow-lg shadow-emerald-500/20 hover:scale-105 transition-transform">
              JOIN THE LABEL
            </button>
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
            <button onClick={() => setCurrentPage('login')} className="bg-emerald-500 text-black p-4 rounded-2xl font-black text-center text-xs tracking-widest mt-2">LOGIN TO PORTAL</button>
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
          {/* Subtle Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#05010a] via-transparent to-[#05010a]"></div>
          <div className="absolute inset-0 bg-black/40"></div>
        </div>

        <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 items-center gap-12 md:gap-16 lg:gap-20 relative z-10">
          <div className="text-left">
            <div className="flex items-center gap-3 mb-6 md:mb-8">
              <div className="h-[1px] w-8 md:w-12 bg-emerald-500"></div>
              <span className="text-emerald-500 font-bold tracking-[0.4em] text-[10px] uppercase">Welcome to SWARA X RECORDS</span>
            </div>
            <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-black mb-6 md:mb-8 leading-[0.9] tracking-tighter uppercase">
              Global <br />
              <span className="text-slate-500">Music</span> <br />
              Network
            </h1>
            <p className="text-slate-400 text-base md:text-lg lg:text-xl max-w-lg mb-10 md:mb-12 leading-relaxed">
              Release your tracks on Spotify, Apple Music, and YouTube while keeping <span className="text-white font-bold">100% of your earnings</span> and full rights.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 md:gap-6">
              <button 
                onClick={() => setCurrentPage('login')}
                className="bg-white text-black px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-xs md:text-sm hover:scale-105 transition-transform shadow-xl shadow-white/5"
              >
                START UPLOADING
              </button>
              <button onClick={() => scrollToSection('about')} className="bg-white/5 border border-white/10 backdrop-blur-md px-8 md:px-10 py-4 md:py-5 rounded-2xl font-black text-xs md:text-sm hover:bg-white/10 transition-all">
                VIEW CATALOG
              </button>
            </div>
          </div>

          <div className="hidden lg:block relative h-[500px]">
            {/* Focused Orbiting Icons around central element */}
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
              <div className="w-56 h-56 bg-emerald-600/10 rounded-full flex items-center justify-center backdrop-blur-3xl border border-white/10">
                <Music size={100} className="text-emerald-400 opacity-80" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Distribution (Marquee) */}
      <section className="py-24 bg-black/40 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <span className="text-emerald-500 font-bold tracking-[0.3em] uppercase text-xs mb-4 block tracking-widest">Global Distribution</span>
          <h2 className="text-4xl md:text-5xl font-black mb-6">Distribute your songs on all platforms</h2>
          <p className="text-slate-500 max-w-3xl mx-auto mb-16 text-sm md:text-base">
            Easily distribute your songs to all major music platforms like Spotify, Apple Music, YouTube, and more.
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
      <section id="about" className="py-20 md:py-32 px-4 relative z-10">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 md:gap-20 items-center">
          <div className="flex flex-col items-center lg:items-start">
            <div className="relative">
              <div className="text-[50px] sm:text-[80px] md:text-[140px] font-black leading-none tracking-tighter uppercase text-white/5 whitespace-nowrap">SWARA X RECORDS</div>
              <div className="flex items-center justify-between w-full mt-[-5px] sm:mt-[-10px] md:mt-[-20px]">
                <div className="h-[2px] flex-1 bg-white"></div>
                <div className="px-2 md:px-4 text-xl sm:text-2xl md:text-4xl font-bold tracking-[0.2em] uppercase">RECORDS</div>
                <div className="h-[2px] flex-1 bg-white"></div>
              </div>
            </div>
          </div>
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <h2 className="text-3xl md:text-6xl font-black leading-tight tracking-tight uppercase">Your Best Trusted <br className="hidden md:block" /> CMS Partner</h2>
            <p className="text-slate-400 text-sm md:text-base">At SWARA X RECORDS, we specialize in music distribution, YouTube CMS, and artist channel management.</p>
            <div className="grid grid-cols-3 gap-4 md:gap-8 pt-4">
              <StatItem value="90+" label="Clients" />
              <StatItem value="5+" label="Years" />
              <StatItem value="50k+" label="Tracks" />
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section id="services" className="py-20 md:py-32 px-4 bg-black/40 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-20">
            <h2 className="text-3xl md:text-6xl font-black tracking-tight uppercase">Our Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            <ServiceCardImg icon={<Youtube size={24} />} title="Youtube Monetization Services" desc="Maximize your earnings with our YouTube Monetization Services." />
            <ServiceCardImg icon={<Music size={24} />} title="Song Distribution Services" desc="Distribute your songs to Spotify, Apple Music, and YouTube." />
            <ServiceCardImg icon={<Copyright size={24} />} title="Copyright Management" desc="Protect your music with our Copyright Management services." />
            <ServiceCardImg icon={<Users size={24} />} title="Artist Channel Management" desc="Get your Official Artist Channel on YouTube today." />
            <ServiceCardImg icon={<Send size={20} />} title="Youtube Channel Growth" desc="Grow your YouTube channel with expert SEO strategies." />
            <ServiceCardImg icon={<Layers size={24} />} title="CMS Services" desc="End-to-end content management services for all artists." />
          </div>
        </div>
      </section>

      {/* Detailed Features Section */}
      <section id="features-detailed" className="py-20 md:py-32 px-4 relative z-10 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 items-center gap-12 lg:gap-20">
            
            {/* Left Features */}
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

            {/* Center Mobile App Mockup */}
            <div className="relative flex justify-center py-6 md:py-10 order-1 lg:order-2">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] md:w-[350px] h-[250px] md:h-[350px] bg-emerald-600/5 rounded-full blur-[60px] md:blur-[80px] pointer-events-none"></div>
              {/* Phone Frame */}
              <div className="w-[260px] md:w-[300px] h-[520px] md:h-[600px] bg-[#111] border-[6px] md:border-[8px] border-[#222] rounded-[40px] md:rounded-[50px] shadow-2xl relative overflow-hidden z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 md:w-32 h-5 md:h-6 bg-[#222] rounded-b-xl md:rounded-b-2xl z-20"></div>
                {/* App Content */}
                <div className="h-full w-full bg-black p-3 md:p-4 pt-8 md:pt-10 flex flex-col gap-3 md:gap-4">
                  <div className="flex items-center justify-between mb-1 md:mb-2">
                    <span className="text-[8px] md:text-[10px] font-bold text-slate-500 uppercase tracking-widest">Growth Optimization</span>
                    <div className="text-[10px] md:text-xs font-black tracking-tighter text-white">SWARA X <span className="text-slate-500">RECORDS</span></div>
                  </div>
                  <div className="p-3 md:p-4 rounded-xl md:rounded-2xl bg-white/5 border border-white/10">
                    <div className="text-[7px] md:text-[8px] uppercase font-bold text-slate-500 mb-1">Total Subscribers</div>
                    <div className="text-lg md:text-xl font-bold">356</div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 md:gap-3">
                    <div className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/5 border border-white/10">
                      <div className="text-[6px] md:text-[7px] uppercase font-bold text-slate-500 mb-1">Avg. Views/Day</div>
                      <div className="text-base md:text-lg font-bold">283</div>
                    </div>
                    <div className="p-2 md:p-3 rounded-xl md:rounded-2xl bg-white/5 border border-white/10">
                      <div className="text-[6px] md:text-[7px] uppercase font-bold text-slate-500 mb-1">Watch Time</div>
                      <div className="text-base md:text-lg font-bold">2,105h</div>
                    </div>
                  </div>
                  <div className="flex-1 rounded-xl md:rounded-2xl bg-white/5 border border-white/10 p-3 md:p-4 mt-1 md:mt-2">
                    <div className="text-[7px] md:text-[8px] uppercase font-bold text-slate-500 mb-3 md:mb-4">Engagement Stats</div>
                    <div className="space-y-3 md:space-y-4">
                      <div className="h-1.5 md:h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[70%] bg-emerald-500"></div>
                      </div>
                      <div className="h-1.5 md:h-2 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full w-[45%] bg-yellow-600"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Features */}
            <div className="space-y-12 md:space-y-16 order-3">
              <FeatureItem 
                icon={<DollarSign size={24} className="text-black" />}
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
                icon={<Headphones size={24} className="text-black" />}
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
            <span className="text-2xl font-black tracking-tighter uppercase text-emerald-500 italic">SWARA X RECORDS<sup>®</sup></span>
            <span className="text-[10px] tracking-[0.3em] font-bold text-slate-400 mb-6 uppercase tracking-widest">Records Digital</span>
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
              <li className="hover:text-emerald-500 cursor-pointer">Distribution Agreement</li>
              <li className="hover:text-emerald-500 cursor-pointer">Privacy Policy</li>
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

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="space-y-1 text-center lg:text-left">
      <div className="text-3xl md:text-5xl font-black text-white">{value}</div>
      <div className="text-[10px] md:text-xs font-bold text-emerald-500 uppercase tracking-widest">{label}</div>
    </div>
  );
}

function ServiceCardImg({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="p-10 rounded-[32px] bg-white/5 border border-white/10 hover:border-emerald-500 transition-all group backdrop-blur-md">
      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center mb-10 border border-white/10 group-hover:bg-emerald-500 group-hover:text-black transition-all">
        {icon}
      </div>
      <h3 className="text-2xl font-black mb-4 tracking-tighter uppercase leading-none">{title}</h3>
      <p className="text-slate-500 text-sm leading-relaxed">{desc}</p>
    </div>
  );
}

function FeatureItem({ icon, title, desc, align }: { icon: React.ReactNode; title: string; desc: string; align: 'left' | 'right' }) {
  return (
    <div className={`flex flex-col ${align === 'right' ? 'lg:items-end lg:text-right' : 'lg:items-start lg:text-left'} items-center text-center gap-4 group`}>
      <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-500/20 transform group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <div className="space-y-2">
        <h3 className="text-xl font-black tracking-tight uppercase leading-tight">{title}</h3>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed max-w-xs">{desc}</p>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: React.ReactNode }) {
  return (
    <div className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center hover:bg-emerald-500 hover:text-black transition-all cursor-pointer">{icon}</div>
  );
}

// Minimal Auth/Dashboard
// Updated AuthPage
function AuthPage({ setPage, enterAsDemo }: { setPage: (page: string) => void, enterAsDemo: (role: 'admin' | 'user') => void }) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    phoneNumber: '',
    socialLink: ''
  });

  // KYC States
  const [aadhaarFront, setAadhaarFront] = useState<File | null>(null);
  const [aadhaarBack, setAadhaarBack] = useState<File | null>(null);
  const [panCard, setPanCard] = useState<File | null>(null);
  const [headshot, setHeadshot] = useState<File | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      setPage('dashboard');
    } catch (err: any) {
      if (err.code === 'auth/user-not-found') {
        setError('Account not found. Please sign up first.');
      } else if (err.code === 'auth/wrong-password') {
        setError('Incorrect password.');
      } else if (err.code === 'auth/operation-not-allowed') {
        // Automatically enter as demo if Firebase auth is not configured yet
        const role = formData.email === 'admin@swaraxrecords.com' ? 'admin' : 'user';
        enterAsDemo(role);
      } else {
        setError(err.message || 'Login failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters long.');
      return;
    }

    if (!formData.phoneNumber || formData.phoneNumber.length < 10) {
      setError('Please enter a valid mobile number.');
      return;
    }

    if (!aadhaarFront || !aadhaarBack || !panCard || !headshot) {
      setError('All KYC documents (Aadhaar Front/Back, PAN, and Headshot) are required.');
      return;
    }

    if (!formData.socialLink) {
      setError('A social media link is required for verification.');
      return;
    }

    setIsLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
      const user = userCredential.user;

      await updateProfile(user, { displayName: formData.name });

      const role: 'user' | 'admin' = formData.email.toLowerCase() === 'admin@swaraxrecords.com' ? 'admin' : 'user';

      const userProfile: UserData = {
        uid: user.uid,
        email: user.email!,
        phoneNumber: formData.phoneNumber,
        displayName: formData.name,
        role: role,
        kycStatus: role === 'admin' ? 'verified' : 'pending',
        aadhaarFrontUrl: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=300',
        aadhaarBackUrl: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=300',
        panUrl: 'https://images.unsplash.com/photo-1621252179027-94459d278660?auto=format&fit=crop&q=80&w=300',
        headshotUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=300',
        socialLink: formData.socialLink,
        createdAt: serverTimestamp()
      };

      await setDoc(doc(db, 'users', user.uid), userProfile);
      setPage('dashboard');
    } catch (err: any) {
      if (err.code === 'auth/operation-not-allowed') {
        enterAsDemo('user');
      } else {
        setError(err.message || 'Signup failed.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const quickLogin = async (type: 'admin' | 'user') => {
    setError('');
    setIsLoading(true);
    const email = type === 'admin' ? 'admin@swaraxrecords.com' : 'artist@swaraxrecords.com';
    const password = type === 'admin' ? 'admin1234' : 'artist1234';
    
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setPage('dashboard');
    } catch (err: any) {
      if (err.code === 'auth/operation-not-allowed') {
        // System bypass: let them in if Firebase is not yet fully configured
        enterAsDemo(type);
      } else if (err.code === 'auth/user-not-found') {
        const demoData = {
          ...formData,
          email,
          password,
          name: type === 'admin' ? 'Demo Admin' : 'Demo Artist',
          phoneNumber: type === 'admin' ? '9999999999' : '8888888888',
          socialLink: 'https://swaraxrecords.com'
        };
        // Fallback to local access if signup would also fail
        enterAsDemo(type);
      } else {
        setError('Quick Login failed: ' + err.message);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05010a] flex items-center justify-center p-4 md:p-10 text-white font-sans overflow-y-auto py-20">
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-yellow-600/5 blur-[120px] rounded-full"></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-xl bg-black/40 border border-white/10 backdrop-blur-2xl p-8 md:p-12 rounded-[40px] relative z-10 shadow-2xl"
      >
        <div className="flex flex-col items-center gap-2 mb-10 text-center">
          <div className="p-4 bg-emerald-500 rounded-2xl shadow-xl shadow-emerald-500/20 mb-4">
            <Music className="text-black" size={32} />
          </div>
          <h2 className="text-3xl font-black tracking-tighter uppercase">Artist Portal</h2>
          <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">{isLogin ? 'Direct Access' : 'Create Artist Account'}</p>
        </div>

        <div className={`grid ${isLogin ? 'hidden' : 'grid-cols-1 md:grid-cols-2'} gap-6 mb-8`}>
          <button 
            onClick={() => quickLogin('admin')}
            className="flex flex-col items-center gap-4 p-8 rounded-[40px] bg-white/5 border border-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldCheck size={80} />
            </div>
            <div className="p-5 bg-emerald-500/10 rounded-2xl group-hover:scale-110 transition-transform">
              <ShieldCheck size={40} className="text-emerald-500" />
            </div>
            <div className="text-center relative z-10">
              <span className="text-sm font-black uppercase tracking-widest text-white block mb-1">Admin Control</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Manage Labels, Artists & KYCs</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-emerald-500 opacity-0 group-hover:opacity-100 transition-all">
              ENTER SYSTEM <ArrowRight size={14} />
            </div>
          </button>

          <button 
            onClick={() => quickLogin('user')}
            className="flex flex-col items-center gap-4 p-8 rounded-[40px] bg-white/5 border border-white/5 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Users size={80} />
            </div>
            <div className="p-5 bg-emerald-500/10 rounded-2xl group-hover:scale-110 transition-transform">
              <Users size={40} className="text-emerald-500" />
            </div>
            <div className="text-center relative z-10">
              <span className="text-sm font-black uppercase tracking-widest text-white block mb-1">Artist Portal</span>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Upload Music & Track Royalties</span>
            </div>
            <div className="mt-4 flex items-center gap-2 text-[10px] font-black text-emerald-500 opacity-0 group-hover:opacity-100 transition-all">
              ENTER PORTAL <ArrowRight size={14} />
            </div>
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl flex items-center gap-3 text-red-500 text-[10px] font-bold uppercase tracking-widest leading-relaxed">
            <AlertCircle size={14} /> {error}
          </div>
        )}

        {isLogin ? (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <span className="text-[10px] font-black text-emerald-500/60 uppercase tracking-[0.3em]">Quick Access Enabled</span>
            </div>
            <div className="flex flex-col gap-4">
              <button 
                onClick={() => enterAsDemo('admin')}
                className="w-full py-6 rounded-[24px] bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group flex items-center justify-between px-8"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-black">
                    <ShieldCheck size={24} />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-black uppercase tracking-widest text-white group-hover:text-emerald-500 transition-colors">Admin Dashboard</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Review & Verify Assets</div>
                  </div>
                </div>
                <ArrowRight size={18} className="text-slate-700 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
              </button>

              <button 
                onClick={() => enterAsDemo('user')}
                className="w-full py-6 rounded-[24px] bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/5 transition-all group flex items-center justify-between px-8"
              >
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center text-black">
                    <Users size={24} />
                  </div>
                  <div className="text-left">
                    <div className="text-xs font-black uppercase tracking-widest text-white group-hover:text-emerald-500 transition-colors">Artist Portal</div>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter">Upload & Track Releases</div>
                  </div>
                </div>
                <ArrowRight size={18} className="text-slate-700 group-hover:text-emerald-500 group-hover:translate-x-1 transition-all" />
              </button>
            </div>
            
            <div className="pt-10 flex items-center gap-4">
              <div className="h-px flex-1 bg-white/5"></div>
              <p className="text-[9px] font-bold text-slate-700 uppercase tracking-[0.2em]">Or Register Account</p>
              <div className="h-px flex-1 bg-white/5"></div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSignup} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
               <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Full Artist Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-black/60 border border-white/10 outline-none focus:border-emerald-500 transition-all text-sm font-bold" 
                    placeholder="Enter Name" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Mobile Number</label>
                <div className="relative">
                  <span className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold text-xs">+91</span>
                  <input 
                    required
                    type="tel"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-black/60 border border-white/10 outline-none focus:border-emerald-500 transition-all text-sm font-bold" 
                    placeholder="0000000000" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  required
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full pl-14 pr-6 py-4 rounded-2xl bg-black/60 border border-white/10 outline-none focus:border-emerald-500 transition-all text-sm font-bold" 
                  placeholder="artist@swaraxrecords.com" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Password</label>
              <div className="relative">
                <ShieldCheck size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" />
                <input 
                  required
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  className="w-full pl-14 pr-14 py-4 rounded-2xl bg-black/60 border border-white/10 outline-none focus:border-emerald-500 transition-all text-sm font-bold" 
                  placeholder="••••••••" 
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              <p className="text-[9px] text-slate-600 font-bold uppercase tracking-widest ml-4">Minimum 8 characters</p>
            </div>

            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-3 mb-2">
                <Music size={16} className="text-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Artist Profile & Links</span>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Social Media Profile Link</label>
                <div className="relative">
                  <Instagram size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input 
                    required
                    value={formData.socialLink}
                    onChange={(e) => setFormData({...formData, socialLink: e.target.value})}
                    className="w-full pl-14 pr-6 py-4 rounded-2xl bg-black/60 border border-white/10 outline-none focus:border-emerald-500 transition-all text-sm font-bold" 
                    placeholder="Instagram/Facebook/Spotify URL" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">Professional Headshot</label>
                <KYCUpload label="Headshot" file={headshot} setFile={setHeadshot} />
              </div>

              <div className="flex items-center gap-3 mb-2 pt-4">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40">Identity Verification</span>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <KYCUpload label="Aadhaar Front" file={aadhaarFront} setFile={setAadhaarFront} />
                <KYCUpload label="Aadhaar Back" file={aadhaarBack} setFile={setAadhaarBack} />
                <KYCUpload label="PAN Card" file={panCard} setFile={setPanCard} />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoading}
              className="w-full py-5 rounded-2xl bg-emerald-500 text-black font-black text-xs md:text-sm tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 flex items-center justify-center gap-3 mt-4"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <UserPlus size={20} />
              )}
              CREATE ACCOUNT
            </button>
          </form>
        )}

        {!isLogin && (
          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mb-4">
              Already have an account?
            </p>
            <button 
              onClick={() => setIsLogin(true)}
              className="text-white font-black text-xs uppercase tracking-widest hover:text-emerald-500 transition-colors"
            >
              Back to Direct Login
            </button>
          </div>
        )}

        {isLogin && (
          <div className="mt-10 pt-8 border-t border-white/5 text-center">
            <button 
              onClick={() => setIsLogin(false)}
              className="px-8 py-3 rounded-xl border border-white/10 text-slate-500 font-bold text-[10px] uppercase tracking-widest hover:bg-white/5 hover:text-white transition-all"
            >
              Request Portal Registration
            </button>
          </div>
        )}

        <button onClick={() => setPage('landing')} className="w-full mt-6 text-slate-600 hover:text-white text-[9px] font-bold uppercase tracking-[0.3em] transition-all">
          ← BACK TO HOME
        </button>
      </motion.div>
    </div>
  );
}

function KYCUpload({ label, file, setFile }: { label: string; file: File | null; setFile: (f: File | null) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">{label}</label>
      <div className="relative group">
        <input 
          type="file" 
          accept="image/*"
          onChange={(e) => setFile(e.target.files?.[0] || null)}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
        />
        <div className={`p-4 rounded-xl bg-white/5 border border-dashed ${file ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/10'} group-hover:bg-white/10 transition-all flex items-center gap-4`}>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${file ? 'bg-emerald-500 text-black' : 'bg-white/5 text-slate-500'}`}>
            {file ? <Check size={16} /> : <Camera size={16} />}
          </div>
          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-400 truncate max-w-[120px]">
            {file ? file.name : `Upload ${label}`}
          </span>
        </div>
      </div>
    </div>
  );
}

// --- Signature Pad Component ---
const SignaturePad = React.forwardRef(({ onSave, onClear }: { onSave: (dataUrl: string) => void, onClear: () => void }, ref) => {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = React.useState(false);
  const lastPos = React.useRef({ x: 0, y: 0 });

  React.useImperativeHandle(ref, () => ({
    clear: () => {
      clear();
    }
  }));

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Scale for high DPI
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    
    ctx.strokeStyle = '#000000';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getPos = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    const clientX = ('touches' in e) ? e.touches[0].clientX : (e as React.MouseEvent).clientX;
    const clientY = ('touches' in e) ? e.touches[0].clientY : (e as React.MouseEvent).clientY;
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const pos = getPos(e);
    lastPos.current = pos;
    setIsDrawing(true);
    
    // Prevent scrolling on touch
    if ('touches' in e) {
      if (e.cancelable) e.preventDefault();
    }
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (canvas) {
      onSave(canvas.toDataURL());
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const pos = getPos(e);

    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    
    lastPos.current = pos;

    // Prevent scrolling on touch
    if ('touches' in e) {
      if (e.cancelable) e.preventDefault();
    }
  };

  const clear = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);
    onClear();
  };

  return (
    <div className="relative aspect-[3/1] md:aspect-[4/1] w-full bg-white overflow-hidden cursor-crosshair">
      <canvas 
        ref={canvasRef}
        className="w-full h-full touch-none"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
    </div>
  );
});

// User Dashboard
function UserDashboard({ setPage, user, userData, handleLogout, isDemoMode }: { 
  setPage: (page: string) => void; 
  user: FirebaseUser | null;
  userData: UserData | null;
  handleLogout: () => void;
  isDemoMode: boolean;
}) {
  const [releases, setReleases] = useState<Release[]>([]);
  const [labels, setLabels] = useState<any[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [isRegisteringLabel, setIsRegisteringLabel] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const sigPadRef = React.useRef<any>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState<any[]>([]);
  
  const [newLabel, setNewLabel] = useState({
    labelName: '',
    youtubeUrl: '',
    signature: '',
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  useEffect(() => {
    if (logoFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setLogoPreview(reader.result as string);
      };
      reader.readAsDataURL(logoFile);
    } else {
      setLogoPreview(null);
    }
  }, [logoFile]);

  useEffect(() => {
    if (isDemoMode) {
      setLabels([
        {
          id: 'label-1',
          userId: 'demo-artist',
          labelName: 'SWARA X RECORDS',
          youtubeUrl: 'https://youtube.com/swarax',
          logoUrl: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300',
          status: 'approved',
          createdAt: { seconds: Date.now() / 1000 }
        }
      ]);
      return;
    }
    if (!user) return;
    const q = query(collection(db, 'labels'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setLabels(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'labels'));
    return () => unsubscribe();
  }, [user, isDemoMode]);

  const handleRegisterLabel = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemoMode) {
      const labelData = {
        id: 'new-lab-' + Date.now(),
        userId: 'demo-artist',
        labelName: newLabel.labelName,
        youtubeUrl: newLabel.youtubeUrl,
        logoUrl: logoPreview || '',
        status: 'pending',
        createdAt: { seconds: Date.now() / 1000 }
      };
      setLabels([labelData, ...labels]);
      setIsRegisteringLabel(false);
      setNewLabel({ labelName: '', youtubeUrl: '', signature: '' });
      setLogoFile(null);
      return;
    }
    if (!user) return;
    try {
      await addDoc(collection(db, 'labels'), {
        userId: user.uid,
        labelName: newLabel.labelName,
        youtubeUrl: newLabel.youtubeUrl,
        signature: newLabel.signature,
        logoUrl: '', // In real app, upload to storage first
        status: 'pending',
        createdAt: serverTimestamp()
      });
      setIsRegisteringLabel(false);
      setNewLabel({ labelName: '', youtubeUrl: '', signature: '' });
      setLogoFile(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'labels');
    }
  };

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'notifications'), 
      where('userId', '==', user.uid),
      orderBy('createdAt', 'desc')
    );
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(d => ({ id: d.id, ...d.data() }));
      setNotifications(data);
    }, (error) => {
      handleFirestoreError(error, OperationType.GET, 'notifications');
    });
    return () => unsubscribe();
  }, [user]);

  const [currentStep, setCurrentStep] = useState<'information' | 'track' | 'stores' | 'agreement'>('information');

  const navItems = [
    { id: 'dashboard', label: 'DASHBOARD' },
    { id: 'releases', label: 'RELEASES' },
    { id: 'artists', label: 'ARTISTS' },
    { id: 'labels', label: 'LABELS' },
    { id: 'requests', label: 'SERVICE REQUEST' },
    { id: 'promotion', label: 'PROMOTION' },
    { id: 'cms', label: 'YOUTUBE CMS' },
    { id: 'revenue', label: 'REVENUE' },
    { id: 'analytics', label: 'ANALYTICS' },
  ];

  const [newRelease, setNewRelease] = useState({ 
    title: '', 
    artist: '', 
    labelName: '',
    productionYear: new Date().getFullYear().toString(),
    genre: 'Hindi Pop',
    subgenre: '',
    format: 'Single',
    pLine: '',
    cLine: '',
    author: '',
    composer: '',
    isrc: '',
    upc: '',
    price: 'Standard',
    explicit: false,
    language: 'Hindi',
    secondaryType: 'Original',
    producer: '',
    publisher: '',
    youtubeContentId: '',
    stores: [
      'Spotify', 'iTunes', 'Amazon Music', 'Deezer', 'TIDAL',
      '7digital', 'PhonoNet', 'Qobuz', 'JioSaavn', 'Anghami',
      'JOOX', 'KKBOX', 'QQ Music', 'Yandex Music', 'TikTok', 'Facebook'
    ],
    signature: '',
    signatureText: ''
  });
  const [artworkFile, setArtworkFile] = useState<File | null>(null);
  const [mp3File, setMp3File] = useState<File | null>(null);
  const [artworkPreview, setArtworkPreview] = useState<string | null>(null);

  useEffect(() => {
    if (artworkFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setArtworkPreview(reader.result as string);
      };
      reader.readAsDataURL(artworkFile);
    } else {
      setArtworkPreview(null);
    }
  }, [artworkFile]);

  useEffect(() => {
    if (isDemoMode) {
      setReleases([
        {
          id: 'demo-1',
          userId: 'demo-artist',
          title: 'Morning Vibes',
          artist: 'Artist Demo',
          labelName: 'SWARA X RECORDS',
          productionYear: '2026',
          genre: 'Pop',
          subgenre: 'Commercial',
          format: 'Single',
          pLine: '2026 SWARA X RECORDS',
          cLine: '2026 SWARA X RECORDS',
          author: 'Arijit Singh',
          composer: 'Pritam',
          isrc: 'IN-S68-24-00001',
          upc: '8901234567890',
          price: 'Standard',
          explicit: false,
          language: 'Hindi',
          secondaryType: 'Original',
          producer: 'Pritam',
          publisher: 'SWARA X RECORDS Publishing',
          youtubeContentId: 'Yes',
          stores: ['Spotify', 'Apple Music', 'iTunes'],
          status: 'approved',
          audioUrl: '',
          artworkUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=300',
          streams: 12500,
          earnings: 450.25,
          signature: 'demo-signature',
          createdAt: { seconds: Date.now() / 1000 }
        }
      ]);
      return;
    }
    if (!user) return;
    const q = query(collection(db, 'releases'), where('userId', '==', user.uid), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Release));
      setReleases(data);
    }, (error) => handleFirestoreError(error, OperationType.LIST, 'releases'));

    return () => unsubscribe();
  }, [user, isDemoMode]);

  const handleCreateRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isDemoMode) {
      const releaseData: Release = {
        id: 'new-' + Date.now(),
        userId: 'demo-artist',
        title: newRelease.title,
        artist: newRelease.artist || 'Artist Demo',
        labelName: newRelease.labelName || 'Independent',
        productionYear: newRelease.productionYear,
        genre: newRelease.genre,
        subgenre: newRelease.subgenre,
        format: newRelease.format,
        pLine: newRelease.pLine,
        cLine: newRelease.cLine,
        author: newRelease.author,
        composer: newRelease.composer,
        isrc: newRelease.isrc,
        upc: newRelease.upc,
        price: newRelease.price,
        explicit: newRelease.explicit,
        language: newRelease.language,
        secondaryType: newRelease.secondaryType,
        producer: newRelease.producer,
        publisher: newRelease.publisher,
        youtubeContentId: newRelease.youtubeContentId,
        stores: newRelease.stores,
        signature: newRelease.signature,
        signatureText: newRelease.signatureText,
        status: 'pending',
        audioUrl: '',
        artworkUrl: artworkPreview || '',
        streams: 0,
        earnings: 0,
        createdAt: { seconds: Date.now() / 1000 }
      };
      setReleases([releaseData, ...releases]);
      setIsUploading(false);
      setCurrentStep('information');
      return;
    }
    if (!user) return;
    
    try {
      await addDoc(collection(db, 'releases'), {
        userId: user.uid,
        title: newRelease.title,
        artist: newRelease.artist || user.displayName || 'Artist',
        labelName: newRelease.labelName,
        productionYear: newRelease.productionYear,
        genre: newRelease.genre,
        subgenre: newRelease.subgenre,
        format: newRelease.format,
        pLine: newRelease.pLine,
        cLine: newRelease.cLine,
        author: newRelease.author,
        composer: newRelease.composer,
        isrc: newRelease.isrc,
        upc: newRelease.upc,
        price: newRelease.price,
        explicit: newRelease.explicit,
        language: newRelease.language,
        secondaryType: newRelease.secondaryType,
        producer: newRelease.producer,
        publisher: newRelease.publisher,
        youtubeContentId: newRelease.youtubeContentId,
        stores: newRelease.stores,
        signature: newRelease.signature,
        signatureText: newRelease.signatureText,
        status: 'pending',
        audioUrl: '', 
        artworkUrl: '',
        streams: 0,
        earnings: 0,
        createdAt: serverTimestamp()
      });
      setIsUploading(false);
      setCurrentStep('information');
      setNewRelease({ 
        title: '', 
        artist: '', 
        labelName: '',
        productionYear: new Date().getFullYear().toString(),
        genre: 'Hindi Pop',
        subgenre: '',
        format: 'Single',
        pLine: '',
        cLine: '',
        author: '',
        composer: '',
        isrc: '',
        upc: '',
        price: 'Standard',
        explicit: false,
        language: 'Hindi',
        secondaryType: 'Original',
        producer: '',
        publisher: '',
        youtubeContentId: '',
        stores: [
          'Spotify', 'iTunes', 'Amazon Music', 'Deezer', 'TIDAL',
          '7digital', 'PhonoNet', 'Qobuz', 'JioSaavn', 'Anghami',
          'JOOX', 'KKBOX', 'QQ Music', 'Yandex Music', 'TikTok', 'Facebook'
        ],
        signature: '',
        signatureText: ''
      });
      setArtworkFile(null);
      setMp3File(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'releases');
    }
  };

  return (
    <div className="min-h-screen bg-[#05010a] text-white font-sans selection:bg-emerald-500/30 selection:text-white pb-20">
      {/* Top Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#05010a] sticky top-0 z-[100] backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="text-lg font-black tracking-tighter text-white uppercase italic">SWARA X RECORDS</span>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMenuOpen(false);
              }}
              className={`text-[9px] font-black tracking-[0.2em] transition-all px-1 py-5 relative ${
                activeTab === item.id ? 'text-emerald-500' : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-emerald-500 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4 font-sans">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] font-black text-white leading-none">{userData?.displayName || 'User'}</span>
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">Artist</span>
          </div>

          {/* Notifications Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 text-slate-400 hover:text-white transition-all relative group"
            >
              <Bell size={20} className={notifications.some(n => !n.read) ? 'animate-bounce-slow' : ''} />
              {notifications.some(n => !n.read) && (
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-[#050914]" />
              )}
            </button>

            <AnimatePresence>
              {showNotifications && (
                <>
                  <div className="fixed inset-0 z-[110]" onClick={() => setShowNotifications(false)} />
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    className="absolute right-0 mt-4 w-80 bg-[#05010a] border border-white/10 rounded-3xl shadow-2xl z-[120] overflow-hidden"
                  >
                    <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/5">
                      <h3 className="text-[10px] font-black uppercase tracking-widest text-white">Notifications</h3>
                      <button 
                        onClick={() => setNotifications(notifications.map(n => ({...n, read: true})))}
                        className="text-[8px] font-black text-emerald-500 uppercase tracking-widest hover:underline"
                      >
                        Mark all as read
                      </button>
                    </div>
                    <div className="max-h-[400px] overflow-y-auto custom-scrollbar">
                      {notifications.length === 0 ? (
                        <div className="p-8 text-center">
                          <Bell size={32} className="text-slate-800 mx-auto mb-3" />
                          <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">No notifications yet</p>
                        </div>
                      ) : (
                        notifications.map(notification => (
                          <div 
                            key={notification.id} 
                            className={`p-4 border-b border-white/5 flex gap-3 transition-all hover:bg-white/5 ${!notification.read ? 'bg-emerald-500/5' : ''}`}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                              notification.type === 'rejection' ? 'bg-red-500/20 text-red-500' : 
                              notification.type === 'approval' ? 'bg-green-500/20 text-green-500' : 'bg-emerald-500/20 text-emerald-500'
                            }`}>
                              {notification.type === 'rejection' ? <AlertCircle size={14} /> : 
                               notification.type === 'approval' ? <CheckCircle2 size={14} /> : <Bell size={14} />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-start mb-1">
                                <h4 className="text-[11px] font-black text-white uppercase truncate">{notification.title}</h4>
                                <span className="text-[8px] font-medium text-slate-500 whitespace-nowrap ml-2">{notification.timestamp}</span>
                              </div>
                              <p className="text-[10px] text-slate-400 leading-relaxed line-clamp-2">{notification.message}</p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>

          <button onClick={handleLogout} className="relative group">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-black text-[10px] text-black border-2 border-white/10 group-hover:scale-105 transition-transform">
              {userData?.displayName?.charAt(0) || 'U'}
            </div>
          </button>
          <button 
            className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-16 z-[90] bg-[#05010a] lg:hidden p-6 space-y-4 border-t border-white/5"
          >
            <div className="grid grid-cols-1 gap-2 overflow-y-auto max-h-[80vh]">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl text-xs font-black tracking-widest transition-all ${
                    activeTab === item.id ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={handleLogout}
                className="w-full text-left p-4 rounded-2xl text-xs font-black tracking-widest bg-red-500/10 text-red-500 flex items-center gap-2 mt-4"
              >
                <LogOut size={14} /> LOGOUT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-[1400px] mx-auto p-4 md:p-8 lg:p-12 space-y-8 md:space-y-12 pb-24">
        {activeTab === 'dashboard' ? (
          <div className="space-y-10 md:space-y-16">
            {/* Welcome Section */}
            <section className="relative p-8 md:p-12 overflow-hidden rounded-[30px] md:rounded-[40px] bg-gradient-to-br from-[#111] to-[#05010a] border border-white/5 shadow-2xl">
              <div className="relative z-10">
                <h1 className="text-3xl md:text-4xl lg:text-3xl font-black mb-4 tracking-tight">Hello, Welcome Back!</h1>
                <p className="text-slate-400 text-xs md:text-sm lg:text-base max-w-xl mb-8 leading-relaxed">Your professional music distribution suite. Manage your releases, track revenue, and grow your artist brand worldwide.</p>
                <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
                   <button 
                    onClick={() => setIsUploading(true)}
                    className="px-8 py-3 md:py-4 bg-emerald-500 text-black rounded-full font-black text-[10px] tracking-widest uppercase hover:bg-emerald-400 transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
                  >
                    <PlusCircle size={14} /> NEW RELEASE
                  </button>
                  <button className="px-8 py-3 md:py-4 bg-white/5 border border-white/10 text-white rounded-full font-black text-[10px] tracking-widest uppercase hover:bg-white/10 transition-all flex items-center justify-center">
                    VIEW ANALYTICS
                  </button>
                </div>
              </div>
              
              {/* Decorative Circle */}
              <div className="absolute -top-24 -right-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px]" />

              {/* Floating Images (Decorative) */}
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[400px] hidden xl:flex items-center gap-4 pr-12 pointer-events-none">
                <div className="w-28 h-36 rounded-2xl overflow-hidden shadow-2xl rotate-[-5deg] border border-white/10">
                  <img src="https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="w-28 h-36 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                   <img src="https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="w-28 h-36 rounded-2xl overflow-hidden shadow-2xl rotate-[5deg] border border-white/10">
                   <img src="https://images.unsplash.com/photo-1557672172-298e090bd0f1?auto=format&fit=crop&q=80&w=300" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
              </div>
            </section>

            <div className="space-y-8 md:space-y-12">
              <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-8 mb-8">
                <div>
                  <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase text-white flex items-center gap-2">
                    RECENT ACTIVITY
                  </h1>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-1">LATEST ECOSYSTEM UPDATES</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/5">
                  {['RELEASES', 'LABELS', 'ARTISTS', 'USERS', 'ADS'].map((tab, idx) => (
                    <button 
                      key={tab}
                      className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
                        idx === 0 ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
                {/* Left Column: Donut Chart */}
                <div className="lg:col-span-5 bg-white/5 border border-white/5 rounded-[30px] md:rounded-[40px] p-6 md:p-10 flex flex-col items-center">
                  <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 md:mb-10 w-full text-center">CATALOG STATUS</h3>
                  
                  <div className="w-full h-[250px] md:h-[300px] relative">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={[
                            { name: 'Pending', value: releases.filter(r => r.status === 'pending').length, color: '#f59e0b' },
                            { name: 'Approved', value: releases.filter(r => r.status === 'approved').length, color: '#10b981' },
                            { name: 'Rejected', value: releases.filter(r => r.status === 'rejected').length, color: '#ef4444' },
                            { name: 'Processing', value: 0, color: '#eab308' },
                          ]}
                          innerRadius={60}
                          outerRadius={90}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          <Cell fill="#f59e0b" />
                          <Cell fill="#10b981" />
                          <Cell fill="#ef4444" />
                          <Cell fill="#eab308" />
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                      <div className="text-3xl md:text-4xl font-black text-white">{releases.length}</div>
                      <div className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">RELEASES</div>
                    </div>
                  </div>

                  <div className="mt-8 md:mt-10 grid grid-cols-2 gap-x-6 md:gap-x-12 gap-y-4 md:gap-y-6 w-full">
                    <LegendItem label="PENDING" count={releases.filter(r => r.status === 'pending').length} color="bg-yellow-500" />
                    <LegendItem label="APPROVED" count={releases.filter(r => r.status === 'approved').length} color="bg-emerald-500" />
                    <LegendItem label="REJECTED" count={releases.filter(r => r.status === 'rejected').length} color="bg-red-500" />
                    <LegendItem label="TOTAL STORE" count={navItems.length} color="bg-yellow-600" />
                  </div>
                </div>

                {/* Right Column: Stat Cards */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <IntelCard label="EARNINGS" value={releases.reduce((acc, r) => acc + r.earnings, 0).toFixed(0)} prefix="₹" color="text-emerald-500" />
                  <IntelCard label="STREAMS" value={releases.reduce((acc, r) => acc + r.streams, 0)} color="text-yellow-600" />
                  <IntelCard label="APPROVED" value={releases.filter(r => r.status === 'approved').length} color="text-emerald-500" />
                  <IntelCard label="PENDING" value={releases.filter(r => r.status === 'pending').length} color="text-yellow-500" />
                  <div className="sm:col-span-1">
                    <IntelCard label="STATUS" value={userData?.kycStatus === 'verified' ? 100 : 50} suffix="%" color="text-emerald-400" />
                  </div>
                </div>
              </div>
            </div>

            <section className="bg-white/5 border border-white/5 rounded-[30px] md:rounded-[40px] overflow-hidden">
               <div className="p-8 md:p-10 border-b border-white/5 flex justify-between items-center">
                  <div>
                    <h3 className="text-2xl font-black uppercase tracking-tight text-white leading-none">RECENT RELEASES</h3>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-2">LATEST SUBMISSION STREAM</p>
                  </div>
                  <button onClick={() => setActiveTab('releases')} className="px-6 py-2 rounded-xl border border-white/10 text-[9px] font-black text-blue-500 uppercase tracking-widest hover:bg-white/5 transition-all">VIEW ALL</button>
               </div>
               
               <div className="p-0">
                  {releases.length === 0 ? (
                    <div className="p-10 py-20 text-center flex flex-col items-center">
                      <Disc size={40} className="text-slate-800 mb-4 animate-spin-slow" />
                      <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">No recent activity detected.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="border-b border-white/5">
                            <th className="px-10 py-4 text-[9px] font-black text-slate-600 uppercase tracking-widest">RELEASE TITLE</th>
                            <th className="px-6 py-4 text-[9px] font-black text-slate-600 uppercase tracking-widest">MAIN ARTIST</th>
                            <th className="px-6 py-4 text-[9px] font-black text-slate-600 uppercase tracking-widest">LABEL</th>
                            <th className="px-6 py-4 text-[9px] font-black text-slate-600 uppercase tracking-widest">STATUS</th>
                            <th className="px-10 py-4 text-[9px] font-black text-slate-600 uppercase tracking-widest text-right">DATE</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-white/[0.02]">
                          {releases.slice(0, 8).map(release => (
                            <tr key={release.id} className="group hover:bg-white/[0.02] transition-colors">
                              <td className="px-10 py-5">
                                <div className="flex flex-col gap-1">
                                  <span className="text-xs font-black uppercase text-white transition-colors">{release.title}</span>
                                  <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">ID: {release.id.toString().slice(0, 3)}</span>
                                </div>
                              </td>
                              <td className="px-6 py-5">
                                <span className="text-[10px] font-black uppercase text-slate-400 group-hover:text-white transition-colors">{release.artist}</span>
                              </td>
                              <td className="px-6 py-5">
                                <span className="text-[10px] font-black uppercase text-slate-400 group-hover:text-white transition-colors">{release.labelName || 'Self Released'}</span>
                              </td>
                              <td className="px-6 py-5">
                                <span className={`inline-block text-[7px] font-black px-2 py-0.5 rounded-[4px] uppercase tracking-widest ${
                                  release.status === 'approved' ? 'bg-emerald-500 text-black' : 
                                  release.status === 'pending' ? 'bg-yellow-500 text-black' : 
                                  'bg-red-500 text-white'
                                }`}>
                                  {release.status === 'approved' ? 'IN PROCESS' : release.status === 'pending' ? 'PENDING' : 'REJECTED'}
                                </span>
                              </td>
                              <td className="px-10 py-5 text-right">
                                <span className="text-[10px] font-black uppercase text-slate-500">{new Date(release.createdAt?.seconds ? release.createdAt.seconds * 1000 : Date.now()).toLocaleDateString()}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
               </div>
            </section>
          </div>
        ) : activeTab === 'releases' ? (
          <div className="bg-white/5 border border-white/5 rounded-[40px] p-8 lg:p-12">
             <div className="flex justify-between items-center mb-10">
                <div>
                  <h2 className="text-2xl lg:text-3xl font-black tracking-tight uppercase italic">Your Catalog</h2>
                  <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Manage and track your music</p>
                </div>
                <button 
                  onClick={() => setIsUploading(true)}
                  className="px-6 py-3 bg-emerald-500 text-black rounded-xl font-black text-xs uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-emerald-500/20"
                >
                  NEW RELEASE
                </button>
             </div>
             
             <div className="space-y-4">
                {releases.map(release => (
                  <div key={release.id} className="p-6 rounded-[32px] bg-black/40 border border-white/5 flex flex-col md:flex-row items-center gap-6 group hover:border-emerald-500/20 transition-all">
                    <div className="w-20 h-20 bg-white/5 rounded-2xl border border-white/10 overflow-hidden shrink-0 transition-transform group-hover:scale-105">
                       <img src={release.artworkUrl} className="w-full h-full object-cover" alt="" />
                    </div>
                    <div className="flex-1 min-w-0 text-center md:text-left">
                       <h3 className="text-xl font-black uppercase tracking-tighter mb-1 truncate">{release.title}</h3>
                       <div className="flex flex-wrap justify-center md:justify-start gap-4 text-[10px] font-bold text-slate-500 uppercase tracking-widest">
                          <span className="flex items-center gap-1.5"><Mic2 size={12} /> {release.artist}</span>
                          <span className="flex items-center gap-1.5"><Disc size={12} /> {release.labelName}</span>
                          <span className="flex items-center gap-1.5"><Calendar size={12} /> {release.productionYear}</span>
                       </div>
                    </div>
                    <div className="flex items-center gap-8">
                       <div className="text-center">
                          <div className="text-slate-600 text-[8px] font-black uppercase tracking-widest mb-0.5">Earnings</div>
                          <div className="text-lg font-black text-white">₹{release.earnings.toFixed(2)}</div>
                       </div>
                       <div className="text-right">
                          <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                            release.status === 'approved' ? 'text-green-500 border-green-500/20 bg-green-500/5' :
                            release.status === 'pending' ? 'text-yellow-500 border-yellow-500/20 bg-yellow-500/5' :
                            'text-red-500 border-red-500/20 bg-red-500/5'
                          }`}>
                            {release.status}
                          </div>
                       </div>
                    </div>
                  </div>
                ))}
             </div>
             {releases.length === 0 && (
                <div className="py-24 text-center">
                   <Disc size={80} className="text-slate-800 m-auto mb-6 opacity-20" />
                   <h3 className="text-lg font-black uppercase text-slate-400 mb-2">No Music Distributed</h3>
                   <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">Start your journey by uploading your first single.</p>
                </div>
             )}
          </div>
        ) : activeTab === 'labels' ? (
          isRegisteringLabel ? (
             <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
               <div className="flex items-center gap-6">
                 <button 
                  onClick={() => setIsRegisteringLabel(false)}
                  className="p-3 bg-white/5 border border-white/10 rounded-2xl text-slate-400 hover:text-white transition-all focus:outline-none"
                 >
                   <ArrowLeft size={20} />
                 </button>
                 <div>
                   <h1 className="text-2xl font-black uppercase tracking-tight text-white leading-none">REGISTER LABEL</h1>
                   <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1.5">PROVIDE FIRM DETAILS AND AGREEMENT</p>
                 </div>
               </div>

               <div className="bg-white/5 border border-white/5 rounded-[32px] p-8 lg:p-12">
                  <form onSubmit={handleRegisterLabel} className="space-y-12">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 border-b border-white/5 pb-12">
                      {/* Logo Upload - Left */}
                      <div className="space-y-4">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest block ml-2">
                          LABEL LOGO (HIGH QUALITY) <span className="text-blue-500">(Max 5MB)</span>
                        </label>
                        <div className="relative group h-[320px] w-full max-w-[280px]">
                          <input 
                            type="file" 
                            accept="image/*"
                            onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                          />
                          <div className={`w-full h-full rounded-[32px] border border-white/10 bg-white/2 transition-all flex flex-col items-center justify-center overflow-hidden ${logoPreview ? '' : 'border-dashed hover:bg-white/5'}`}>
                            {logoPreview ? (
                              <img src={logoPreview} className="w-full h-full object-cover" />
                            ) : (
                              <>
                                <Upload size={40} className="text-slate-800 mb-4" />
                                <div className="text-center">
                                  <p className="text-[11px] font-black uppercase text-white">Upload File</p>
                                  <p className="text-[9px] font-bold text-slate-500 uppercase mt-1">JPG/JPEG or PNG (Ref)</p>
                                </div>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Fields - Right */}
                      <div className="space-y-8 flex flex-col justify-start py-4">
                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4 font-sans">LEGAL LABEL NAME *</label>
                          <input 
                            required
                            value={newLabel.labelName}
                            onChange={(e) => setNewLabel({...newLabel, labelName: e.target.value})}
                            className="w-full px-6 py-4 rounded-2xl bg-black border border-white/5 outline-none focus:border-white/10 text-sm font-bold transition-all text-white placeholder:text-slate-700" 
                            placeholder="Enter Label Name"
                          />
                        </div>

                        <div className="space-y-2">
                          <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4 font-sans">YOUTUBE URL *</label>
                          <input 
                            required
                            value={newLabel.youtubeUrl}
                            onChange={(e) => setNewLabel({...newLabel, youtubeUrl: e.target.value})}
                            className="w-full px-6 py-4 rounded-2xl bg-black border border-white/5 outline-none focus:border-white/10 text-sm font-bold transition-all text-white placeholder:text-slate-700" 
                            placeholder="https://youtube.com/..."
                          />
                        </div>
                      </div>
                    </div>

                    {/* Agreement */}
                    <div className="space-y-8">
                      <div className="text-center">
                        <h3 className="text-lg font-black uppercase tracking-tight text-white mb-2">B2B Distribution Agreement</h3>
                      </div>

                      <div className="bg-black/20 border border-white/5 rounded-[32px] p-8 md:p-12">
                        <p className="text-xs md:text-sm font-medium text-slate-400 leading-relaxed text-center max-w-4xl mx-auto">
                          This agreement is entered into on <span className="text-white font-black">{new Date().toLocaleDateString()}</span> between <span className="text-white font-black">{userData?.displayName || 'Partner'}</span>, owner of <span className="text-white font-black">[{newLabel.labelName || 'Label Name'}]</span> ("Label"), and <span className="text-blue-500 font-black">Right Music</span> ("Distributor").
                          <br /><br />
                          The Label authorizes Right Music to exclusively distribute all music submitted under the mentioned label across global platforms.
                          <br /><br />
                          Right Music will retain a 30% commission from all revenues earned, while the remaining 70% will be paid to the Label.
                          <br /><br />
                          The Label is solely responsible for ensuring that all content is properly licensed. Right Music holds no responsibility for copyright claims, third-party disputes, or any legal issues related to the uploaded content.
                        </p>
                      </div>
                    </div>

                    {/* Signature */}
                    <div className="space-y-4">
                      <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-4">SIGNATURE *</label>
                      <div className="bg-white rounded-[32px] overflow-hidden border border-white/10 shadow-2xl">
                        <SignaturePad 
                          ref={sigPadRef}
                          onSave={(sig) => setNewLabel({...newLabel, signature: sig})}
                          onClear={() => setNewLabel({...newLabel, signature: ''})}
                        />
                      </div>
                      <div className="flex justify-between items-center px-4">
                        <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest leading-none">PLEASE SIGN IN THE BOX ABOVE</p>
                        <button 
                          type="button" 
                          onClick={() => sigPadRef.current?.clear()}
                          className="px-6 py-2 border border-red-500 rounded-xl text-[9px] font-black text-red-500 uppercase tracking-widest hover:bg-red-500 hover:text-white transition-all shadow-lg shadow-red-500/10"
                        >
                          CLEAR SIGNATURE
                        </button>
                      </div>
                    </div>

                    <div className="flex justify-end items-center gap-8 pt-12 border-t border-white/5">
                      <button 
                         type="button"
                         onClick={() => setIsRegisteringLabel(false)}
                         className="text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-all"
                      >
                        CANCEL
                      </button>
                      <button 
                        type="submit"
                        disabled={!newLabel.signature || !newLabel.labelName}
                        className={`px-12 py-5 rounded-2xl font-black text-[10px] tracking-widest uppercase transition-all shadow-xl ${newLabel.signature && newLabel.labelName ? 'bg-blue-600 text-white hover:scale-[1.02] shadow-blue-600/20' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
                      >
                        SUBMIT LABEL
                      </button>
                    </div>
                  </form>
               </div>
             </div>
          ) : (
            <div className="space-y-10">
               <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-3xl font-black tracking-tight uppercase italic">Manage Labels</h2>
                    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Your registered publishing entities</p>
                  </div>
                  <button 
                    onClick={() => setIsRegisteringLabel(true)}
                    className="px-6 py-3 bg-emerald-500 text-black rounded-xl font-black text-[10px] uppercase tracking-widest hover:scale-105 transition-all shadow-xl shadow-emerald-500/20"
                  >
                    REGISTER NEW LABEL
                  </button>
               </div>
               
               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {labels.map(label => (
                    <div key={label.id} className="p-5 rounded-[24px] bg-white/5 border border-white/5 flex flex-col gap-4 group hover:border-emerald-500/20 transition-all">
                       <div className="w-full aspect-[2/1] bg-black/40 rounded-xl border border-white/5 overflow-hidden shrink-0 relative">
                          <img src={label.logoUrl || 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=300'} className="w-full h-full object-cover" alt="" />
                          <div className={`absolute top-3 right-3 px-2 py-0.5 rounded-md text-[7px] font-black uppercase tracking-widest border ${
                            label.status === 'approved' ? 'bg-emerald-500 text-black border-emerald-500' :
                            label.status === 'pending' ? 'bg-yellow-500 text-black border-yellow-500' :
                            'bg-red-500 text-white border-red-500'
                          }`}>
                            {label.status === 'approved' ? 'VERIFIED' : label.status === 'pending' ? 'PENDING' : 'REJECTED'}
                          </div>
                       </div>
                       <div className="space-y-0.5">
                          <h3 className="text-lg font-black uppercase tracking-tighter truncate text-white">{label.labelName}</h3>
                          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest truncate">{label.youtubeUrl}</p>
                       </div>
                       <div className="pt-3 border-t border-white/5 flex justify-between items-center">
                          <span className="text-[9px] font-black uppercase text-slate-600">{new Date(label.createdAt?.seconds ? label.createdAt.seconds * 1000 : Date.now()).toLocaleDateString()}</span>
                          <button className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:underline">MANAGE</button>
                       </div>
                    </div>
                  ))}
               </div>

               {labels.length === 0 && (
                  <div className="py-24 text-center bg-white/2 border border-dashed border-white/5 rounded-[40px]">
                     <PlusCircle size={60} className="text-slate-800 m-auto mb-4 opacity-20" />
                     <h3 className="text-lg font-black uppercase text-slate-500 mb-2 tracking-tight">No Labels Registered</h3>
                     <p className="text-slate-600 text-xs font-bold uppercase tracking-widest">Register your label to start professional distribution.</p>
                  </div>
               )}
            </div>
          )
        ) : (
          <div className="p-24 flex flex-col items-center justify-center bg-white/5 border border-white/5 rounded-[40px] text-center">
             <h2 className="text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-4 italic text-white/10">{activeTab}</h2>
             <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest max-w-sm leading-relaxed">This professional module is currently being optimized for your SWARA X RECORDS dashboard.</p>
          </div>
        )}
        
        <footer className="pt-16 border-t border-white/5 text-center">
          <p className="text-[#333] text-[9px] font-black uppercase tracking-[0.5em]">SWARA X RECORDS. GLOBAL DISTRIBUTION NETWORK.</p>
        </footer>
      </main>

      {/* Upload Modal */}
      <AnimatePresence>
        {isUploading && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsUploading(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-[#0a0a0a] border border-white/10 rounded-[32px] p-6 relative z-10 shadow-2xl"
            >
              <div className="flex flex-col items-center mb-6 text-center relative">
                <button 
                  onClick={() => setIsUploading(false)} 
                  className="absolute -top-1 -right-1 p-2 text-slate-500 hover:text-white bg-white/5 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X size={18} />
                </button>
                <div className="w-10 h-1 bg-emerald-500 rounded-full mb-3"></div>
                <h2 className="text-2xl font-black uppercase tracking-tighter text-white">
                  {currentStep === 'information' ? 'Release Information' : currentStep === 'track' ? 'Track Information' : currentStep === 'stores' ? 'Store Selection' : 'Distribution Agreement'}
                </h2>
                <div className="flex items-center gap-2 mt-2">
                  <div className={`h-1 w-1 rounded-full ${currentStep === 'information' ? 'bg-emerald-500' : 'bg-white/20'}`}></div>
                  <div className="h-px w-6 bg-white/10"></div>
                  <div className={`h-1 w-1 rounded-full ${currentStep === 'track' ? 'bg-emerald-500' : 'bg-white/20'}`}></div>
                  <div className="h-px w-6 bg-white/10"></div>
                  <div className={`h-1 w-1 rounded-full ${currentStep === 'stores' ? 'bg-emerald-500' : 'bg-white/20'}`}></div>
                  <div className="h-px w-6 bg-white/10"></div>
                  <div className={`h-1 w-1 rounded-full ${currentStep === 'agreement' ? 'bg-emerald-500' : 'bg-white/20'}`}></div>
                </div>
              </div>

              <form onSubmit={(e) => {
                e.preventDefault();
                if (currentStep === 'information') {
                  setCurrentStep('track');
                } else if (currentStep === 'track') {
                  setCurrentStep('stores');
                } else if (currentStep === 'stores') {
                  setCurrentStep('agreement');
                } else {
                  handleCreateRelease(e);
                }
              }} className="space-y-4">
                {currentStep === 'information' ? (
                  <>
                    <div className="space-y-3">
                      <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-4 text-center block">Artwork (3000x3000px JPG Only)</label>
                      <div className="relative group aspect-square w-full max-w-[200px] mx-auto">
                        <input 
                          type="file" 
                          accept="image/jpeg"
                          onChange={(e) => setArtworkFile(e.target.files?.[0] || null)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className={`h-full w-full rounded-2xl bg-black border border-dashed ${artworkFile ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/10'} group-hover:bg-white/5 transition-all flex flex-col items-center justify-center overflow-hidden relative`}>
                          {artworkPreview ? (
                            <div className="w-full h-full relative">
                              <img src={artworkPreview} alt="Preview" className="w-full h-full object-cover" />
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                <span className="text-[9px] font-black text-white uppercase tracking-widest bg-black/60 px-3 py-1.5 rounded-full">Change</span>
                              </div>
                            </div>
                          ) : (
                            <>
                              <ImageIcon size={32} className="text-slate-700 group-hover:text-emerald-500 transition-colors mb-2" />
                              <div className="text-center px-4">
                                <span className="block text-[9px] font-black uppercase tracking-widest text-white mb-0.5">Click to Upload</span>
                                <span className="block text-[8px] font-bold uppercase tracking-tighter text-slate-500">3000 x 3000 PX</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Release Title</label>
                        <input 
                          required 
                          value={newRelease.title}
                          onChange={(e) => setNewRelease({...newRelease, title: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Song Name" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Primary Artist</label>
                        <input 
                          required
                          value={newRelease.artist}
                          onChange={(e) => setNewRelease({...newRelease, artist: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Main Artist" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Label Name</label>
                        <input 
                          required
                          value={newRelease.labelName}
                          onChange={(e) => setNewRelease({...newRelease, labelName: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Label Name" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Year</label>
                        <input 
                          required
                          type="number"
                          min="1900"
                          max={new Date().getFullYear()}
                          value={newRelease.productionYear}
                          onChange={(e) => setNewRelease({...newRelease, productionYear: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="2024" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Genre</label>
                        <select 
                          value={newRelease.genre}
                          onChange={(e) => setNewRelease({...newRelease, genre: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all appearance-none"
                        >
                          <option>Hindi Pop</option>
                          <option>Hiphop</option>
                          <option>Bhojpuri</option>
                          <option>Devotional</option>
                          <option>Folk</option>
                          <option>Classical</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Subgenre</label>
                        <input 
                          value={newRelease.subgenre}
                          onChange={(e) => setNewRelease({...newRelease, subgenre: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="e.g. Lofi" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Format</label>
                        <select 
                          value={newRelease.format}
                          onChange={(e) => setNewRelease({...newRelease, format: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all appearance-none"
                        >
                          <option>Single</option>
                          <option>EP</option>
                          <option>Album</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">℗ Line</label>
                        <input 
                          required
                          value={newRelease.pLine}
                          onChange={(e) => setNewRelease({...newRelease, pLine: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="P Line" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">© Line</label>
                        <input 
                          required
                          value={newRelease.cLine}
                          onChange={(e) => setNewRelease({...newRelease, cLine: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="C Line" 
                        />
                      </div>
                    </div>

                    <button 
                      type="submit"
                      className="w-full py-4 bg-emerald-500 text-black font-black rounded-xl text-[10px] tracking-widest hover:scale-[1.02] transition-all shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2"
                    >
                      NEXT STEP <ChevronRight size={14} />
                    </button>
                  </>
                ) : currentStep === 'track' ? (
                  <>
                    <div className="space-y-3">
                      <label className="text-[9px] font-black text-white/40 uppercase tracking-widest ml-4 text-center block">Track Audio (320kbps MP3)</label>
                      <div className="relative group h-24">
                        <input 
                          type="file" 
                          accept=".mp3"
                          onChange={(e) => setMp3File(e.target.files?.[0] || null)}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                        />
                        <div className={`h-full rounded-2xl bg-black border border-dashed ${mp3File ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/10'} group-hover:bg-white/5 transition-all flex flex-col items-center justify-center gap-2 p-3 text-center`}>
                          <FileAudio size={20} className={mp3File ? 'text-emerald-500' : 'text-slate-700'} />
                          <span className="text-[9px] font-bold uppercase tracking-widest text-slate-500 truncate w-full px-4">
                            {mp3File ? mp3File.name : 'Click to Upload MP3'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Author</label>
                        <input 
                          required
                          value={newRelease.author}
                          onChange={(e) => setNewRelease({...newRelease, author: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Lyricist" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Composer</label>
                        <input 
                          required
                          value={newRelease.composer}
                          onChange={(e) => setNewRelease({...newRelease, composer: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Composer" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">ISRC</label>
                        <input 
                          value={newRelease.isrc}
                          onChange={(e) => setNewRelease({...newRelease, isrc: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="IN-XXX-XX-XXXXX" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">UPC/EAN</label>
                        <input 
                          value={newRelease.upc}
                          onChange={(e) => setNewRelease({...newRelease, upc: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Barcode" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Language</label>
                        <select 
                          value={newRelease.language}
                          onChange={(e) => setNewRelease({...newRelease, language: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all appearance-none"
                        >
                          <option>Hindi</option>
                          <option>English</option>
                          <option>Bhojpuri</option>
                          <option>Punjabi</option>
                          <option>Marathi</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Price</label>
                        <select 
                          value={newRelease.price}
                          onChange={(e) => setNewRelease({...newRelease, price: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all appearance-none"
                        >
                          <option>Standard</option>
                          <option>Budget</option>
                          <option>Mid</option>
                          <option>Full</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Producer</label>
                        <input 
                          required
                          value={newRelease.producer}
                          onChange={(e) => setNewRelease({...newRelease, producer: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Producer" 
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Publisher</label>
                        <input 
                          required
                          value={newRelease.publisher}
                          onChange={(e) => setNewRelease({...newRelease, publisher: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all" 
                          placeholder="Publisher" 
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Youtube Content ID</label>
                        <select 
                          value={newRelease.youtubeContentId}
                          onChange={(e) => setNewRelease({...newRelease, youtubeContentId: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all appearance-none"
                        >
                          <option value="">Select</option>
                          <option value="Yes">Yes</option>
                          <option value="No">No</option>
                        </select>
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Parental Advisory</label>
                        <div className="flex items-center gap-3 h-[46px]">
                          <button 
                            type="button"
                            onClick={() => setNewRelease({...newRelease, explicit: false})}
                            className={`flex-1 h-full rounded-xl border transition-all text-[9px] font-black ${!newRelease.explicit ? 'bg-green-500/10 border-green-500 text-green-500' : 'bg-black border-white/10 text-slate-500'}`}
                          >
                            CLEAN
                          </button>
                          <button 
                            type="button"
                            onClick={() => setNewRelease({...newRelease, explicit: true})}
                            className={`flex-1 h-full rounded-xl border transition-all text-[9px] font-black ${newRelease.explicit ? 'bg-red-500/10 border-red-500 text-red-500' : 'bg-black border-white/10 text-slate-500'}`}
                          >
                            EXPLICIT
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="space-y-1.5">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Track Type</label>
                        <select 
                          value={newRelease.secondaryType}
                          onChange={(e) => setNewRelease({...newRelease, secondaryType: e.target.value})}
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all appearance-none"
                        >
                          <option>Original</option>
                          <option>Instrumental</option>
                          <option>Karaoke</option>
                          <option>Cover</option>
                        </select>
                      </div>
                    </div>

                    <div className="flex gap-3 pt-2">
                      <button 
                        type="button"
                        onClick={() => setCurrentStep('information')}
                        className="px-6 py-4 border border-white/10 text-white font-black rounded-xl text-[10px] tracking-widest hover:bg-white/5 transition-all"
                      >
                        BACK
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 py-4 bg-emerald-500 text-black font-black rounded-xl text-[10px] tracking-widest hover:scale-[1.02] transition-all shadow-xl shadow-emerald-500/20"
                      >
                        NEXT STEP <ChevronRight size={14} className="inline ml-1" />
                      </button>
                    </div>
                  </>
                ) : currentStep === 'stores' ? (
                  <>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between px-4 mb-2">
                         <label className="text-[10px] font-black text-white/40 uppercase tracking-widest">Select Distribution Outlets</label>
                         <button 
                          type="button" 
                          onClick={() => {
                            const allStoresList = [
                              'Spotify', 'iTunes', 'Amazon Music', 'Deezer', 'TIDAL',
                              '7digital', 'PhonoNet', 'Qobuz', 'JioSaavn', 'Anghami',
                              'JOOX', 'KKBOX', 'QQ Music', 'Yandex Music', 'TikTok', 'Facebook'
                            ];
                            if (newRelease.stores.length === allStoresList.length) {
                              setNewRelease({...newRelease, stores: []});
                            } else {
                              setNewRelease({...newRelease, stores: allStoresList});
                            }
                          }}
                          className="text-[9px] font-black text-emerald-500 uppercase tracking-widest"
                         >
                           {newRelease.stores.length >= 16 ? 'Deselect All' : 'Select All'}
                         </button>
                      </div>
                      
                      <div className="max-h-[340px] overflow-y-auto pr-2 custom-scrollbar space-y-6">
                        {[
                          {
                            title: "Global Major Platforms",
                            items: [
                              { id: 'Spotify', name: 'Spotify', icon: <Music size={14} />, color: '#1DB954' },
                              { id: 'iTunes', name: 'iTunes', icon: <Apple size={14} />, color: '#FB5268' },
                              { id: 'Amazon Music', name: 'Amazon Music', icon: <Music size={14} />, color: '#00A8E1' },
                              { id: 'Deezer', name: 'Deezer', icon: <Music size={14} />, color: '#A238FF' },
                              { id: 'TIDAL', name: 'TIDAL', icon: <Music size={14} />, color: '#000000' }
                            ]
                          },
                          {
                            title: "High Fidelity & Discovery",
                            items: [
                              { id: 'Qobuz', name: 'Qobuz', icon: <Music size={14} />, color: '#00D1FF' },
                              { id: '7digital', name: '7digital', icon: <PlusCircle size= {14} />, color: '#666666' },
                              { id: 'PhonoNet', name: 'PhonoNet', icon: <Layers size={14} />, color: '#333333' }
                            ]
                          },
                          {
                            title: "Regional Leaders",
                            items: [
                              { id: 'JioSaavn', name: 'JioSaavn', icon: <Globe size={14} />, color: '#00D1FF' },
                              { id: 'Anghami', name: 'Anghami', icon: <Music size={14} />, color: '#9039FF' },
                              { id: 'JOOX', name: 'JOOX', icon: <Disc size={14} />, color: '#FFD700' },
                              { id: 'KKBOX', name: 'KKBOX', icon: <Smartphone size={14} />, color: '#2C8EED' },
                              { id: 'QQ Music', name: 'QQ Music', icon: <Music size={14} />, color: '#31C27C' },
                              { id: 'Yandex Music', name: 'Yandex Music', icon: <Music size={14} />, color: '#FFCC00' }
                            ]
                          },
                          {
                            title: "Social & Viral",
                            items: [
                              { id: 'TikTok', name: 'TikTok', icon: <Music size={14} />, color: '#000000' },
                              { id: 'Facebook', name: 'Facebook', icon: <Facebook size={14} />, color: '#1877F2' }
                            ]
                          }
                        ].map((group) => (
                          <div key={group.title} className="space-y-2">
                            <h3 className="text-[8px] font-black text-slate-500 uppercase tracking-[0.2em] px-2">{group.title}</h3>
                            <div className="grid grid-cols-2 gap-2">
                              {group.items.map((store) => (
                                <label 
                                  key={store.id}
                                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${newRelease.stores.includes(store.id) ? 'bg-white/5 border-white/20 text-white shadow-lg' : 'bg-black border-white/5 text-slate-500 hover:border-white/10'}`}
                                >
                                  <input 
                                    type="checkbox"
                                    className="hidden"
                                    checked={newRelease.stores.includes(store.id)}
                                    onChange={() => {
                                      if (newRelease.stores.includes(store.id)) {
                                        setNewRelease({...newRelease, stores: newRelease.stores.filter(s => s !== store.id)});
                                      } else {
                                        setNewRelease({...newRelease, stores: [...newRelease.stores, store.id]});
                                      }
                                    }}
                                  />
                                  <div 
                                    className={`p-1.5 rounded-md transition-colors shrink-0`}
                                    style={{ 
                                      backgroundColor: newRelease.stores.includes(store.id) ? store.color : 'rgba(255,255,255,0.05)',
                                      color: newRelease.stores.includes(store.id) ? (store.color === '#000000' ? 'white' : 'black') : store.color 
                                    }}
                                  >
                                    {store.icon}
                                  </div>
                                  <span className="text-[10px] font-black uppercase tracking-tight truncate">{store.name}</span>
                                </label>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button"
                        onClick={() => setCurrentStep('track')}
                        className="px-6 py-4 border border-white/10 text-white font-black rounded-xl text-[10px] tracking-widest hover:bg-white/5 transition-all"
                      >
                        BACK
                      </button>
                      <button 
                        type="submit"
                        className="flex-1 py-4 bg-emerald-500 text-black font-black rounded-xl text-[10px] tracking-widest hover:scale-[1.02] transition-all shadow-xl shadow-emerald-500/20"
                      >
                        NEXT STEP <ChevronRight size={14} className="inline ml-1" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="space-y-4">
                      <div className="bg-black/40 border border-white/5 rounded-2xl p-4 max-h-[180px] overflow-y-auto custom-scrollbar">
                        <p className="text-[10px] font-medium text-slate-400 leading-relaxed uppercase tracking-wide">
                          By clicking "SUBMIT" and providing your electronic signature, you (the "Artist/Label") represent and warrant that you own or control all rights in and to the recordings and copyrights being submitted. You grant <span className="text-emerald-500 font-black">SWARA X RECORDS</span> the non-exclusive right to distribute your music to digital stores and streaming platforms.
                          <br /><br />
                          1. You confirm that the content does not infringe upon any third-party intellectual property.
                          <br />
                          2. You agree to a 80/20 revenue share model unless otherwise specified in your plan.
                          <br />
                          3. You certify that all technical requirements (artwork size, audio quality) are met.
                          <br />
                          4. <span className="text-red-500 uppercase font-black">SWARA X RECORDS</span> reserves the right to reject any content that is deemed inappropriate or low quality.
                        </p>
                      </div>

                      <div className="flex items-start gap-3 px-2">
                        <input type="checkbox" required className="mt-1 accent-emerald-500" id="agree-terms" />
                        <label htmlFor="agree-terms" className="text-[9px] text-slate-500 font-bold uppercase tracking-widest leading-tight cursor-pointer">
                          I agree to the terms and conditions and confirm that I own 100% rights to this content.
                        </label>
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-4">Full Artist Name / Signature</label>
                        <input 
                          required 
                          className="w-full px-5 py-3 rounded-xl bg-black border border-white/10 outline-none focus:border-emerald-500 text-xs font-bold transition-all mb-2" 
                          placeholder="Type your full legal name"
                          onChange={(e) => setNewRelease({...newRelease, signatureText: e.target.value})}
                        />
                        <SignaturePad 
                          onSave={(sig) => setNewRelease({...newRelease, signature: sig})}
                          onClear={() => setNewRelease({...newRelease, signature: ''})}
                        />
                      </div>
                    </div>

                    <div className="flex gap-3 pt-4">
                      <button 
                        type="button"
                        onClick={() => setCurrentStep('stores')}
                        className="px-6 py-4 border border-white/10 text-white font-black rounded-xl text-[10px] tracking-widest hover:bg-white/5 transition-all"
                      >
                        BACK
                      </button>
                      <button 
                        type="submit"
                        disabled={!newRelease.signature}
                        className={`flex-1 py-4 font-black rounded-xl text-[10px] tracking-widest transition-all shadow-xl ${newRelease.signature ? 'bg-emerald-500 text-black hover:scale-[1.02] shadow-emerald-500/20' : 'bg-slate-800 text-slate-500 cursor-not-allowed'}`}
                      >
                        {uploadProgress > 0 ? `UPLOADING ${uploadProgress}%` : 'SUBMIT FOR REVIEW'}
                      </button>
                    </div>
                  </>
                )}
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Admin Dashboard Component
function AdminDashboard({ setPage, user, userData, handleLogout, isDemoMode }: { 
  setPage: (page: string) => void; 
  user: FirebaseUser | null;
  userData: UserData | null;
  handleLogout: () => void;
  isDemoMode: boolean;
}) {
  const [allReleases, setAllReleases] = useState<Release[]>([]);
  const [allUsers, setAllUsers] = useState<UserData[]>([]);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navItems = [
    { id: 'dashboard', label: 'DASHBOARD' },
    { id: 'releases', label: 'MANAGE RELEASES' },
    { id: 'users', label: 'MANAGE USERS' },
    { id: 'artists', label: 'MANAGE ARTISTS' },
    { id: 'labels', label: 'MANAGE LABELS' },
    { id: 'requests', label: 'SERVICE REQUESTS' },
    { id: 'cms', label: 'YOUTUBE CMS' },
    { id: 'ads', label: 'ADS MANAGEMENT' },
    { id: 'promotion', label: 'PROMOTION' },
    { id: 'revenue', label: 'REVENUE' },
    { id: 'analytics', label: 'ANALYTICS' },
  ];

  useEffect(() => {
    if (isDemoMode) {
      setAllUsers([
        {
          uid: 'artist-1',
          email: 'artist1@example.com',
          phoneNumber: '9876543210',
          displayName: 'Arijit Singh Clone',
          role: 'user',
          kycStatus: 'pending',
          aadhaarFrontUrl: '',
          aadhaarBackUrl: '',
          panUrl: '',
          headshotUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=300',
          socialLink: 'https://instagram.com',
          createdAt: { seconds: Date.now() / 1000 }
        },
        {
          uid: 'artist-2',
          email: 'artist2@example.com',
          phoneNumber: '8765432109',
          displayName: 'Badshah Demo',
          role: 'user',
          kycStatus: 'verified',
          aadhaarFrontUrl: '',
          aadhaarBackUrl: '',
          panUrl: '',
          headshotUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300',
          socialLink: 'https://spotify.com',
          createdAt: { seconds: Date.now() / 1000 }
        }
      ]);
      setAllReleases([
        {
          id: 'rel-1',
          userId: 'artist-1',
          title: 'Tum Hi Ho Remix',
          artist: 'Arijit Clone',
          labelName: 'Independent',
          productionYear: '2024',
          genre: 'Pop',
          subgenre: 'Commercial',
          format: 'Single',
          pLine: '2024 Independent',
          cLine: '2024 Independent',
          author: 'Demo Author',
          composer: 'Demo Composer',
          isrc: '',
          upc: '',
          price: 'Standard',
          explicit: false,
          language: 'Hindi',
          secondaryType: 'Original',
          producer: 'Demo Producer',
          publisher: 'Demo Publisher',
          youtubeContentId: 'No',
          stores: ['Spotify'],
          signature: 'demo-signature',
          status: 'pending',
          audioUrl: '',
          artworkUrl: 'https://images.unsplash.com/photo-1493225255756-d9584f8606e9?auto=format&fit=crop&q=80&w=300',
          streams: 0,
          earnings: 0,
          createdAt: { seconds: Date.now() / 1000 }
        }
      ]);
      return;
    }
    // Admin listeners
    const qReleases = query(collection(db, 'releases'), orderBy('createdAt', 'desc'));
    const unsubscribeReleases = onSnapshot(qReleases, (snapshot) => {
      setAllReleases(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Release)));
    });

    const qUsers = query(collection(db, 'users'), orderBy('createdAt', 'desc'));
    const unsubscribeUsers = onSnapshot(qUsers, (snapshot) => {
      setAllUsers(snapshot.docs.map(doc => ({ ...doc.data() } as UserData)));
    });

    return () => {
      unsubscribeReleases();
      unsubscribeUsers();
    };
  }, []);

  const handleUpdateStatus = async (releaseId: string, status: 'approved' | 'rejected' | 'pending') => {
    const release = allReleases.find(r => r.id === releaseId);
    if (!release) return;

    if (isDemoMode) {
      setAllReleases(prev => prev.map(r => r.id === releaseId ? { ...r, status } : r));
      return;
    }
    try {
      await updateDoc(doc(db, 'releases', releaseId), { status });
      
      // Add notification for the user
      await addDoc(collection(db, 'notifications'), {
        userId: release.userId,
        title: `Release ${status.charAt(0).toUpperCase() + status.slice(1)}`,
        message: `Your release "${release.title}" has been ${status} by the admin team.`,
        type: status === 'approved' ? 'approval' : status === 'rejected' ? 'rejection' : 'info',
        read: false,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `releases/${releaseId}`);
    }
  };

  const handleUpdateUserKYC = async (userId: string, kycStatus: 'verified' | 'rejected' | 'pending') => {
    if (isDemoMode) {
      setAllUsers(prev => prev.map(u => u.uid === userId ? { ...u, kycStatus } : u));
      return;
    }
    try {
      await updateDoc(doc(db, 'users', userId), { kycStatus });

      // Add notification for the user
      await addDoc(collection(db, 'notifications'), {
        userId: userId,
        title: `KYC ${kycStatus.charAt(0).toUpperCase() + kycStatus.slice(1)}`,
        message: `Your KYC verification has been ${kycStatus} by the admin team.`,
        type: kycStatus === 'verified' ? 'approval' : kycStatus === 'rejected' ? 'rejection' : 'info',
        read: false,
        createdAt: serverTimestamp()
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `users/${userId}`);
    }
  };

  const filteredReleases = allReleases.filter(r => 
    r.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    r.artist.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#05010a] text-white font-sans selection:bg-emerald-500/30 selection:text-white pb-20">
      {/* Top Header */}
      <header className="h-16 border-b border-white/5 flex items-center justify-between px-4 md:px-8 bg-[#05010a] sticky top-0 z-[100] backdrop-blur-md">
        <div className="flex items-center gap-2">
          <span className="text-lg font-black tracking-tighter text-white uppercase italic">SWARA X RECORDS</span>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsMenuOpen(false);
              }}
              className={`text-[9px] font-black tracking-[0.2em] transition-all px-1 py-5 relative ${
                activeTab === item.id ? 'text-emerald-500' : 'text-slate-400 hover:text-white'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <div className="absolute bottom-[-1px] left-0 w-full h-[2px] bg-emerald-500 rounded-full" />
              )}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3 md:gap-4">
          <div className="hidden md:flex flex-col items-end mr-2">
            <span className="text-[10px] font-black text-white leading-none">{userData?.displayName || 'Admin'}</span>
            <span className="text-[8px] font-bold text-slate-500 uppercase tracking-widest mt-1">Admin</span>
          </div>
          <button onClick={handleLogout} className="relative group">
            <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center font-black text-[10px] text-black border-2 border-white/10 group-hover:scale-105 transition-transform">
              {userData?.displayName?.charAt(0) || 'A'}
            </div>
          </button>
          <button 
            className="lg:hidden p-2 text-slate-400 hover:text-white transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 top-16 z-[90] bg-[#05010a] lg:hidden p-6 space-y-4 border-t border-white/5"
          >
            <div className="grid grid-cols-1 gap-2 overflow-y-auto max-h-[80vh]">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`w-full text-left p-4 rounded-2xl text-xs font-black tracking-widest transition-all ${
                    activeTab === item.id ? 'bg-emerald-500 text-black shadow-lg shadow-emerald-500/20' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={handleLogout}
                className="w-full text-left p-4 rounded-2xl text-xs font-black tracking-widest bg-red-500/10 text-red-500 flex items-center gap-2 mt-4"
              >
                <LogOut size={14} /> LOGOUT
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="max-w-[1400px] mx-auto p-4 md:p-8 lg:p-12 space-y-8 md:space-y-12 pb-24">
        {/* Command Center Hero */}
        {activeTab === 'dashboard' && (
          <section className="relative p-8 md:p-12 overflow-hidden rounded-[30px] md:rounded-[40px] bg-gradient-to-br from-[#111] to-[#05010a] border border-white/5 shadow-2xl grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
            <div className="relative z-10 space-y-6 md:space-y-8">
              <div>
                <h1 className="text-3xl md:text-5xl font-black mb-4 tracking-tighter uppercase italic text-white leading-tight">Command <span className="text-emerald-500">Center</span></h1>
                <p className="text-slate-400 text-xs md:text-sm lg:text-base max-w-xl leading-relaxed">Welcome back, Admin. Your platform ecosystem is performing at optimal capacity. Review the latest submissions and system intelligence below.</p>
              </div>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-3 md:gap-4">
                <MiniHeroStat label="USERS" count={108} />
                <MiniHeroStat label="ARTISTS" count={135} />
                <MiniHeroStat label="LABELS" count={103} />
                <MiniHeroStat label="RELEASES" count={189} />
                <div className="col-span-2 sm:col-span-1">
                  <MiniHeroStat label="ADS" count={1} hasPulse />
                </div>
              </div>
            </div>
            
            {/* Global Notice Board */}
            <div className="relative z-10 bg-white/5 border border-white/10 rounded-[24px] md:rounded-[32px] p-6 md:p-8 space-y-4 md:space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-emerald-500" />
                <h3 className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] text-slate-300">Global Notice Board</h3>
              </div>
              <textarea 
                placeholder="Broadcast a system-wide announcement..."
                className="w-full h-24 md:h-32 bg-black/40 border border-white/10 rounded-xl md:rounded-2xl p-4 text-[11px] md:text-xs text-slate-300 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 transition-all resize-none"
              />
              <button className="w-full py-3 md:py-4 bg-emerald-600 text-black rounded-full font-black text-[10px] tracking-widest uppercase hover:bg-emerald-500 transition-all shadow-xl shadow-emerald-600/20">
                Push Broadcast
              </button>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px]" />
          </section>
        )}

        {/* Process Intel Dashboard */}
        {activeTab === 'dashboard' && (
          <div className="space-y-8 md:space-y-12">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 md:gap-8">
              <div>
                <h1 className="text-2xl md:text-4xl font-black tracking-tighter uppercase italic text-white flex items-center gap-2">
                  PROCESS INTEL
                </h1>
                <p className="text-slate-500 text-[9px] md:text-[10px] font-bold uppercase tracking-[0.2em] md:tracking-[0.3em] mt-1 md:mt-2">STATUS DISTRIBUTION ACROSS MODULES</p>
              </div>

              <div className="flex bg-[#05010a] p-1 rounded-2xl border border-white/5 overflow-x-auto max-w-full no-scrollbar">
                {['RELEASES', 'LABELS', 'ARTISTS', 'USERS', 'ADS'].map((tab) => (
                  <button
                    key={tab}
                    className={`px-4 md:px-6 py-2 rounded-xl text-[8px] md:text-[10px] font-black tracking-widest transition-all whitespace-nowrap ${
                      tab === 'RELEASES' ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/20' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Donut Chart */}
              <div className="lg:col-span-5 bg-white/5 border border-white/5 rounded-[30px] md:rounded-[40px] p-6 md:p-10 flex flex-col items-center">
                <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-8 md:mb-10 w-full text-center">RELEASE DISTRIBUTION</h3>
                
                <div className="w-full h-[250px] md:h-[300px] relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={[
                          { name: 'Pending', value: allReleases.filter(r => r.status === 'pending').length, color: '#f59e0b' },
                          { name: 'Approved', value: allReleases.filter(r => r.status === 'approved').length, color: '#10b981' },
                          { name: 'Rejected', value: allReleases.filter(r => r.status === 'rejected').length, color: '#ef4444' },
                          { name: 'Taken Down', value: 12, color: '#854d0e' }, 
                          { name: 'In Processing', value: 9, color: '#ca8a04' },
                        ]}
                        innerRadius={60}
                        outerRadius={90}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {[
                          { color: '#f59e0b' }, { color: '#10b981' }, { color: '#ef4444' }, { color: '#854d0e' }, { color: '#ca8a04' }
                        ].map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <div className="text-3xl md:text-4xl font-black text-white">{allReleases.length + 12 + 9}</div>
                    <div className="text-[9px] md:text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">TOTAL</div>
                  </div>
                </div>

                <div className="mt-8 md:mt-10 grid grid-cols-2 gap-x-6 md:gap-x-12 gap-y-4 md:gap-y-6 w-full">
                  <LegendItem label="PENDING" count={allReleases.filter(r => r.status === 'pending').length} color="bg-yellow-500" />
                  <LegendItem label="IN PROCESSING" count={9} color="bg-yellow-400" />
                  <LegendItem label="APPROVED" count={allReleases.filter(r => r.status === 'approved').length} color="bg-emerald-500" />
                  <LegendItem label="REJECTED" count={allReleases.filter(r => r.status === 'rejected').length} color="bg-red-500" />
                  <LegendItem label="TAKEN DOWN" count={12} color="bg-yellow-800" />
                </div>
              </div>

              {/* Right Column: Stat Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <IntelCard label="PENDING" value={allReleases.filter(r => r.status === 'pending').length} color="text-yellow-500" />
                <IntelCard label="IN PROCESSING" value={9} color="text-yellow-400" />
                <IntelCard label="APPROVED" value={allReleases.filter(r => r.status === 'approved').length} color="text-emerald-500" />
                <IntelCard label="REJECTED" value={allReleases.filter(r => r.status === 'rejected').length} color="text-red-500" />
                <div className="sm:col-span-1">
                  <IntelCard label="TAKEN DOWN" value={12} color="text-yellow-800" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dynamic Content Sections */}
        {activeTab === 'releases' ? (
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <h2 className="text-2xl font-black tracking-tight uppercase">Release Review</h2>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">Manage music distribution</p>
              </div>
              <div className="relative w-64 md:w-80">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
                <input 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search releases..." 
                  className="w-full pl-12 pr-6 py-3 rounded-xl bg-white/5 border border-white/5 outline-none focus:border-emerald-500 text-xs font-bold transition-all"
                />
              </div>
            </div>
            <div className="grid gap-4">
              {filteredReleases.map(release => (
                <div key={release.id} className="p-6 rounded-[28px] bg-white/5 border border-white/5 flex flex-col md:flex-row items-center gap-6">
                  <div className="w-20 h-20 bg-black rounded-2xl border border-white/10 overflow-hidden shrink-0">
                    {release.artworkUrl ? <img src={release.artworkUrl} className="w-full h-full object-cover" /> : <Music size={40} className="m-auto mt-5 text-slate-800" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-xl font-black uppercase tracking-tighter leading-none">{release.title}</h3>
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-[0.2em] border ${
                        release.status === 'approved' ? 'text-green-500 border-green-500/20' :
                        release.status === 'pending' ? 'text-yellow-500 border-yellow-500/20' :
                        'text-red-500 border-red-500/20'
                      }`}>
                        {release.status}
                      </span>
                    </div>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Artist ID: {release.userId.slice(0, 12)}...</p>
                  </div>
                  <div className="flex gap-2">
                    {release.status === 'pending' ? (
                      <>
                        <button onClick={() => handleUpdateStatus(release.id, 'approved')} className="px-6 py-3 bg-green-500 text-black font-black uppercase text-[10px] rounded-xl tracking-widest shadow-lg shadow-green-500/10">Approve</button>
                        <button onClick={() => handleUpdateStatus(release.id, 'rejected')} className="px-6 py-3 bg-red-500/20 text-red-500 font-black uppercase text-[10px] rounded-xl tracking-widest border border-red-500/20">Reject</button>
                      </>
                    ) : (
                      <button onClick={() => handleUpdateStatus(release.id, 'pending')} className="px-6 py-3 bg-white/5 text-slate-500 font-black uppercase text-[10px] rounded-xl hover:text-white transition-all">Reset</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : activeTab === 'artists' ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {allUsers.map(u => (
              <div key={u.uid} className="p-8 rounded-[32px] bg-white/5 border border-white/5 flex flex-col">
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl border border-white/10 overflow-hidden shrink-0">
                    {u.headshotUrl ? (
                      <img src={u.headshotUrl} className="w-full h-full object-cover" alt={u.displayName} />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-emerald-500 text-black font-black text-2xl">
                        {u.displayName?.charAt(0)}
                      </div>
                    )}
                  </div>
                  <div>
                    <h3 className="text-lg font-black uppercase tracking-tighter leading-tight">{u.displayName}</h3>
                    <p className="text-slate-500 text-[9px] font-bold uppercase tracking-widest">{u.role}</p>
                  </div>
                </div>
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-500">
                    <span>KYC STATUS</span>
                    <span className={u.kycStatus === 'verified' ? 'text-green-500' : 'text-yellow-500'}>{u.kycStatus}</span>
                  </div>
                  <div className="flex justify-between items-center text-[9px] uppercase font-bold tracking-widest text-slate-500">
                    <span>RELEASES</span>
                    <span className="text-white">{allReleases.filter(r => r.userId === u.uid).length}</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 mt-auto">
                   <button onClick={() => handleUpdateUserKYC(u.uid, 'verified')} className="py-3 bg-emerald-500 text-black font-black uppercase text-[9px] rounded-xl tracking-widest">VERIFY</button>
                   <button onClick={() => handleUpdateUserKYC(u.uid, 'rejected')} className="py-3 bg-white/5 text-slate-500 font-black uppercase text-[9px] rounded-xl tracking-widest">REJECT</button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-20 flex flex-col items-center justify-center bg-white/5 border border-white/5 rounded-[40px] text-center">
            <h2 className="text-4xl font-black uppercase tracking-tighter mb-4">{activeTab.replace('_', ' ')}</h2>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest max-w-sm leading-relaxed">This section is currently being integrated into the SWARA X RECORDS platform activity suite.</p>
          </div>
        )}

        {/* Footer */}
        <footer className="pt-12 text-center">
          <p className="text-[#333] text-[10px] font-black uppercase tracking-[0.4em]">© 2026 SWARA X RECORDS. WORLDWIDE DISTRIBUTION.</p>
        </footer>
      </main>
    </div>
  );
}

function LegendItem({ label, count, color }: { label: string; count: number; color: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`w-2.5 h-2.5 rounded-full ${color}`} />
      <div className="flex flex-col">
        <span className="text-[10px] font-black text-white/40 uppercase tracking-widest leading-none mb-1">{label}</span>
        <span className="text-[12px] font-black text-white">{count}</span>
      </div>
    </div>
  );
}

function IntelCard({ label, value, color, prefix, suffix }: { label: string; value: number | string; color: string; prefix?: string; suffix?: string }) {
  return (
    <div className="p-6 md:p-10 rounded-[30px] md:rounded-[40px] bg-white/5 border border-white/5 flex flex-col gap-3 md:gap-4 group hover:border-white/10 transition-all">
      <div className="text-slate-400 uppercase text-[10px] md:text-[11px] font-black tracking-[0.2em]">{label}</div>
      <div className={`text-4xl md:text-6xl font-black ${color} tracking-tighter flex items-baseline gap-1`}>
        {prefix && <span className="text-xl md:text-2xl font-black opacity-50">{prefix}</span>}
        {value}
        {suffix && <span className="text-xl md:text-2xl font-black opacity-50">{suffix}</span>}
      </div>
    </div>
  );
}

function StatCard({ label, value, ringColor }: { label: string; value: string | number; ringColor: 'white' | 'yellow' | 'orange' }) {
  const colors = {
    white: 'border-white md:border-white/20',
    yellow: 'border-emerald-500',
    orange: 'border-emerald-600'
  };

  return (
    <div className="p-8 md:p-10 rounded-[30px] bg-white/5 border border-white/5 flex justify-between items-center group hover:border-white/10 transition-all">
      <div>
        <div className="text-slate-500 uppercase text-[10px] font-black tracking-widest mb-1">{label}</div>
        <div className="text-4xl md:text-5xl font-black text-white tracking-tighter">{value}</div>
      </div>
      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-full border-[6px] md:border-[8px] flex items-center justify-center ${colors[ringColor]} transition-colors`}>
        {/* Placeholder for Ring Chart/Icon */}
      </div>
    </div>
  );
}

// Sub-components
function DashboardStat({ label, value, icon }: { label: string; value: string | number; icon: React.ReactNode }) {
  return (
    <div className="p-8 md:p-10 rounded-[30px] md:rounded-[40px] bg-white/5 border border-white/10 backdrop-blur-xl">
      <div className="flex justify-between items-start mb-4">
        <div className="text-slate-500 uppercase text-[9px] md:text-[10px] font-black tracking-[0.2em]">{label}</div>
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center border border-white/5">{icon}</div>
      </div>
      <div className="text-3xl md:text-5xl font-black text-white tracking-tighter">{value}</div>
    </div>
  );
}

function SupportLink({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all cursor-pointer group">
      <div className="text-slate-500 group-hover:text-emerald-500 transition-colors">{icon}</div>
      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">{label}</span>
      <ChevronRight size={14} className="ml-auto text-slate-700" />
    </div>
  );
}

const AdminNavLink: React.FC<{ 
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string; 
  count?: number;
}> = ({ active, onClick, icon, label, count }) => {
  return (
    <button 
      onClick={onClick}
      className={`w-full p-4 flex items-center justify-between rounded-2xl transition-all ${active ? 'bg-emerald-500 text-black shadow-xl shadow-emerald-500/20' : 'text-slate-500 hover:text-white'}`}
    >
      <div className="flex items-center gap-4">
        {icon}
        <span className="text-xs font-black uppercase tracking-widest">{label}</span>
      </div>
      {count !== undefined && count > 0 && (
        <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${active ? 'bg-black/10' : 'bg-emerald-500/20 text-emerald-500'}`}>
          {count}
        </span>
      )}
    </button>
  );
};

function MiniHeroStat({ label, count, hasPulse }: { label: string; count: number; hasPulse?: boolean }) {
  return (
    <div className="bg-[#1a2b4b]/40 border border-white/5 rounded-xl md:rounded-2xl p-3 md:p-4 min-w-[80px] md:min-w-[100px] flex flex-col gap-1 hover:border-white/10 transition-all group">
      <div className="flex items-center justify-between">
        <span className="text-[8px] md:text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none group-hover:text-slate-400">{label}</span>
        {hasPulse && <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-red-500 animate-pulse" />}
      </div>
      <div className="text-xl md:text-2xl font-black text-white group-hover:scale-105 transition-transform origin-left">{count}</div>
    </div>
  );
}
