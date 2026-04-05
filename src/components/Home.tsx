import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, Zap, Gauge, ShieldCheck } from 'lucide-react';
import BenskyWidget from './BenskyWidget';

interface HomeProps {
  setCurrentPage: (page: string) => void;
}

const Home: React.FC<HomeProps> = ({ setCurrentPage }) => {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920" 
            alt="Performance Car" 
            className="w-full h-full object-cover opacity-30 grayscale"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-4 py-1 mb-6 text-xs font-black tracking-[0.3em] uppercase bg-lime-500 text-black italic">
              ECU Remapping in Donegal
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black tracking-tighter italic uppercase leading-[0.85] text-white mb-8">
              Enhance Your <br />
              <span className="text-lime-400">Performance</span>
            </h1>
            <p className="text-xl text-zinc-300 mb-10 leading-relaxed max-w-xl">
              BF TUNING provides professional ECU remapping, specialising in Stage 1, Stage 2, Eco remapping, DSG tuning, and vehicle diagnostics.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setCurrentPage('contact')}
                className="px-10 py-5 bg-lime-500 hover:bg-lime-600 text-black font-black italic uppercase tracking-widest flex items-center justify-center gap-2 transition-all group"
              >
                Get Started <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => setCurrentPage('services')}
                className="px-10 py-5 bg-zinc-800 hover:bg-zinc-700 text-white font-black italic uppercase tracking-widest transition-all"
              >
                Our Services
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Widget */}
      <section className="py-24 bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <BenskyWidget />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Increased Power",
                desc: "Unlock hidden BHP and torque for a more responsive driving experience.",
                icon: <Zap className="w-8 h-8 text-lime-400" />
              },
              {
                title: "Better Efficiency",
                desc: "Optimized fuel maps can lead to improved MPG on diesel engines.",
                icon: <Gauge className="w-8 h-8 text-lime-400" />
              },
              {
                title: "Safe & Reliable",
                desc: "We tune within safe mechanical limits to ensure long-term engine health.",
                icon: <ShieldCheck className="w-8 h-8 text-lime-400" />
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="p-8 bg-zinc-900/50 border border-zinc-800 rounded-xl hover:border-lime-400/50 transition-all"
              >
                <div className="mb-6">{feature.icon}</div>
                <h3 className="text-xl font-black italic uppercase text-white mb-4">{feature.title}</h3>
                <p className="text-zinc-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
