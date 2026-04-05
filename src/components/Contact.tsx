import React from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send } from 'lucide-react';

const Contact: React.FC = () => {

  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white mb-6"
          >
            Get in <span className="text-lime-400">Touch</span>
          </motion.h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Get in touch for ECU remapping, diagnostics, or performance tuning from our Lifford-based workshop.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Info */}
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-6">
                <div className="w-12 h-12 bg-lime-400/10 rounded-xl flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-lime-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase italic text-sm mb-1">Call / SMS</h4>
                  <a href="tel:00447517069632" className="text-zinc-400 hover:text-lime-400 transition-colors">0044 7517 069632</a>
                </div>
              </div>
              
              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-6">
                <div className="w-12 h-12 bg-[#25D366]/10 rounded-xl flex items-center justify-center shrink-0">
                  <Send className="w-6 h-6 text-[#25D366]" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase italic text-sm mb-1">WhatsApp</h4>
                  <a href="https://wa.me/447517069632" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-[#25D366] transition-colors">Chat with us</a>
                </div>
              </div>

              <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-2xl flex items-center gap-6">
                <div className="w-12 h-12 bg-lime-400/10 rounded-xl flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-lime-400" />
                </div>
                <div>
                  <h4 className="text-white font-bold uppercase italic text-sm mb-1">Email</h4>
                  <a href="mailto:bftuningx@gmail.com" className="text-zinc-400 hover:text-lime-400 transition-colors">bftuningx@gmail.com</a>
                </div>
              </div>
            </div>

            <div className="p-10 bg-zinc-900 border border-zinc-800 rounded-2xl">
              <div className="flex items-center gap-3 mb-8">
                <Clock className="w-6 h-6 text-lime-400" />
                <h3 className="text-2xl font-black italic uppercase text-white">Opening Hours</h3>
              </div>
              <div className="space-y-4">
                {[
                  { day: "Mon - Thur", hours: "18:00 - 22:00" },
                  { day: "Friday", hours: "14:00 - 22:00" },
                  { day: "Saturday", hours: "14:00 - 21:00" },
                  { day: "Sunday", hours: "Limited Availability" }
                ].map((item, i) => (
                  <div key={i} className="flex justify-between items-center py-3 border-b border-zinc-800 last:border-0">
                    <span className="text-zinc-400 font-bold uppercase italic text-sm">{item.day}</span>
                    <span className="text-white font-black italic uppercase tracking-tighter">{item.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-lime-500/10 border border-lime-500/20 rounded-2xl flex items-center gap-6">
              <div className="w-16 h-16 bg-lime-500 rounded-full flex items-center justify-center flex-shrink-0">
                <MapPin className="w-8 h-8 text-black" />
              </div>
              <div>
                <h4 className="text-white font-black italic uppercase tracking-tighter text-xl mb-1">Our Workshop</h4>
                <p className="text-lime-200">Lifford, Donegal. Serving the surrounding areas.</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 bg-zinc-900 border border-zinc-800 rounded-3xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-black border border-zinc-800 rounded px-4 py-3 text-white focus:border-lime-400 outline-none transition-colors"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-black border border-zinc-800 rounded px-4 py-3 text-white focus:border-lime-400 outline-none transition-colors"
                    placeholder="0044..."
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Vehicle Details</label>
                <input 
                  type="text" 
                  className="w-full bg-black border border-zinc-800 rounded px-4 py-3 text-white focus:border-lime-400 outline-none transition-colors"
                  placeholder="Make, Model, Year, Engine"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Service Required</label>
                <select className="w-full bg-black border border-zinc-800 rounded px-4 py-3 text-white focus:border-lime-400 outline-none transition-colors appearance-none">
                  <option>Stage 1 Remap</option>
                  <option>Stage 2 Tuning</option>
                  <option>DSG Tuning</option>
                  <option>Diagnostics</option>
                  <option>Advanced Options</option>
                  <option>Other Enquiry</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-zinc-500">Message</label>
                <textarea 
                  rows={4}
                  className="w-full bg-black border border-zinc-800 rounded px-4 py-3 text-white focus:border-lime-400 outline-none transition-colors"
                  placeholder="How can we help?"
                />
              </div>
              <button className="w-full py-5 bg-lime-500 hover:bg-lime-600 text-black font-black italic uppercase tracking-widest flex items-center justify-center gap-3 transition-all">
                Send Message <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>

        {/* Interactive Map */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="h-[450px] w-full rounded-3xl overflow-hidden border border-zinc-800 relative z-0"
        >
          <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0} 
            src="https://maps.google.com/maps?q=Lifford,%20Donegal&t=&z=13&ie=UTF8&iwloc=&output=embed"
            className="grayscale invert contrast-125 opacity-80"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
