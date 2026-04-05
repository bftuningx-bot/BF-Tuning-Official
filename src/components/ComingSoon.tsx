import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Gauge, Instagram, Facebook, Mail, MapPin, Lock, ArrowRight, X } from 'lucide-react';

interface ComingSoonProps {
  onPreview: () => void;
}

export default function ComingSoon({ onPreview }: ComingSoonProps) {
  const [showPasswordInput, setShowPasswordInput] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simple password protection
    if (password.toLowerCase() === 'bftuning2024') {
      onPreview();
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-lime-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-lime-500/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-3xl w-full text-center z-10">
        {/* Logo Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-16 h-16 bg-lime-500 rounded-2xl flex items-center justify-center shadow-[0_0_30px_rgba(163,230,53,0.3)] rotate-3">
            <Gauge className="w-10 h-10 text-black stroke-[2.5]" />
          </div>
          <div className="text-left">
            <h1 className="text-4xl font-black tracking-tighter italic leading-none">
              BF <span className="text-lime-400">TUNING</span>
            </h1>
            <p className="text-zinc-500 font-bold text-xs tracking-[0.2em] uppercase">Performance Remapping</p>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-6 italic uppercase">
            Something <span className="text-lime-400">Fast</span> is Coming
          </h2>
          <p className="text-zinc-400 text-lg md:text-xl max-w-xl mx-auto mb-12 font-medium">
            We're fine-tuning our new digital workshop. Professional ECU remapping, Eco remapping, performance upgrades, and expert diagnostics are just around the corner.
          </p>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex justify-center mb-12 text-left"
        >
          <div className="bg-zinc-900/50 border border-zinc-800 p-4 rounded-xl flex items-center gap-4 w-full max-w-xs">
            <div className="w-10 h-10 bg-zinc-800 rounded-lg flex items-center justify-center text-lime-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-zinc-500 uppercase font-bold tracking-wider">Location</p>
              <p className="font-bold">Lifford, Co. Donegal</p>
            </div>
          </div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex items-center justify-center gap-6 mb-12"
        >
          <a href="#" className="text-zinc-400 hover:text-lime-400 transition-colors">
            <Instagram className="w-6 h-6" />
          </a>
          <a href="#" className="text-zinc-400 hover:text-lime-400 transition-colors">
            <Facebook className="w-6 h-6" />
          </a>
          <a href="mailto:info@bftuning.com" className="text-zinc-400 hover:text-lime-400 transition-colors">
            <Mail className="w-6 h-6" />
          </a>
        </motion.div>

        {/* Footer / Secret Link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-zinc-600 text-sm font-bold uppercase tracking-widest"
        >
          &copy; {new Date().getFullYear()} BF TUNING &bull; <button onClick={() => setShowPasswordInput(true)} className="hover:text-zinc-400 transition-colors">Admin Login</button>
        </motion.div>

        {/* Password Modal */}
        <AnimatePresence>
          {showPasswordInput && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="bg-zinc-900 border border-zinc-800 p-8 rounded-2xl max-w-sm w-full relative"
              >
                <button 
                  onClick={() => setShowPasswordInput(false)}
                  className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="w-12 h-12 bg-lime-500/10 rounded-xl flex items-center justify-center text-lime-400 mb-6 mx-auto">
                  <Lock className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold mb-2">Admin Access</h3>
                <p className="text-zinc-500 text-sm mb-6">Please enter the workshop key to preview the site.</p>

                <form onSubmit={handleLogin} className="space-y-4">
                  <div className="relative">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password"
                      className={`w-full bg-zinc-950 border ${error ? 'border-red-500' : 'border-zinc-800'} rounded-xl px-4 py-3 text-white focus:outline-none focus:border-lime-500 transition-colors`}
                      autoFocus
                    />
                    {error && (
                      <p className="text-red-500 text-xs mt-1 font-bold">Incorrect workshop key</p>
                    )}
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-lime-500 hover:bg-lime-400 text-black font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95"
                  >
                    Unlock Site <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
