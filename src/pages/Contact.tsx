import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 md:py-32 px-4 relative z-10 flex-1">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-20"
        >
          <h2 className="text-3xl md:text-6xl font-black tracking-tight uppercase">Contact Us</h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto">We'd love to hear from you. Reach out to us for any queries or partnership opportunities.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="p-8 rounded-[32px] pks-card flex flex-col items-center text-center backdrop-blur-md border border-white/10 relative group"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-pink-600/10 rounded-full blur-[60px] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-600/20 text-white mb-6 relative z-10">
              <MapPin size={28} />
            </div>
            <h3 className="text-xl font-bold mb-2">Office Address</h3>
            <p className="text-slate-400 text-sm">Laxmi Nagar New Delhi, 110092</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-[32px] pks-card flex flex-col items-center text-center backdrop-blur-md border border-white/10 relative group"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-pink-600/10 rounded-full blur-[60px] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-600/20 text-white mb-6 relative z-10">
              <Mail size={28} />
            </div>
            <h3 className="text-xl font-bold mb-2">Email Address</h3>
            <p className="text-slate-400 text-sm">info@swaraxrecords.com</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 rounded-[32px] pks-card flex flex-col items-center text-center backdrop-blur-md border border-white/10 relative group"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4/5 h-4/5 bg-pink-600/10 rounded-full blur-[60px] opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity"></div>
            <div className="w-16 h-16 bg-pink-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-600/20 text-white mb-6 relative z-10">
              <Phone size={28} />
            </div>
            <h3 className="text-xl font-bold mb-2">Phone Number</h3>
            <p className="text-slate-400 text-sm tracking-widest">+91 9576314550</p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 w-full max-w-2xl mx-auto h-[150px] md:h-[300px] rounded-[24px] md:rounded-[32px] overflow-hidden border border-white/10 shadow-2xl relative"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-pink-500/20 rounded-full blur-[100px] -z-10 pointer-events-none"></div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112036.56847040432!2d77.199026!3d28.6318538!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd0000000000%3A0x2a2c16d4e13bb223!2sLaxmi%20Nagar%2C%20Delhi!5e0!3m2!1sen!2sin!4v1715000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{border:0}} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </motion.div>
      </div>
    </section>
  );
}
