import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, MapPin, Wrench, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white mb-8">
              About <span className="text-lime-400">BF TUNING</span>
            </h2>
            <p className="text-xl text-zinc-400 leading-relaxed mb-6">
              BF TUNING is a workshop-based ECU remapping and performance tuning business located in Lifford, Donegal.
            </p>
            <p className="text-zinc-400 leading-relaxed mb-8">
              We specialise in safe, reliable ECU tuning for petrol and diesel vehicles, focusing on real-world performance, drivability, and long-term reliability. Every vehicle we work on is tuned individually at our Lifford-based workshop using professional equipment and proven methods.
            </p>
            <div className="space-y-4">
              {[
                "Individually tuned at our workshop",
                "Professional equipment & proven methods",
                "Full health checks before tuning",
                "Focus on quality & consistency"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white font-bold uppercase italic text-sm">
                  <CheckCircle2 className="w-5 h-5 text-lime-400" />
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 md:p-12 md:pb-24 backdrop-blur-sm">
              <h3 className="text-2xl font-black italic uppercase text-white mb-8 flex items-center gap-3">
                <Wrench className="w-6 h-6 text-lime-400" />
                Our Tuning Process
              </h3>
              
              <div className="space-y-8">
                {[
                  { step: "01", title: "Full Health Check", desc: "Complete diagnostic scan to ensure engine health before any tuning." },
                  { step: "02", title: "ECU Data Read", desc: "We extract the original software safely using professional tools." },
                  { step: "03", title: "Custom Calibration", desc: "Software is modified individually for your specific vehicle and needs." },
                  { step: "04", title: "ECU Data Write", desc: "The new performance software is written back to the vehicle's ECU." },
                  { step: "05", title: "Final Logging", desc: "Road testing and data logging to verify perfect performance." }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6 group">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-lime-400 font-black italic group-hover:bg-lime-500 group-hover:text-black transition-colors">
                      {item.step}
                    </div>
                    <div>
                      <h4 className="text-white font-bold uppercase italic text-sm mb-1">{item.title}</h4>
                      <p className="text-zinc-500 text-xs leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="absolute -bottom-6 -right-6 p-8 bg-lime-500 rounded-2xl shadow-2xl hidden md:block">
              <div className="text-4xl font-black italic uppercase text-black">Lifford</div>
              <div className="text-xs font-bold uppercase tracking-widest text-zinc-900">Based Workshop</div>
            </div>
          </motion.div>
        </div>

        {/* Approach */}
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Our Approach",
              desc: "We believe performance tuning should be done properly — not rushed, and not pushed beyond safe limits.",
              icon: <Wrench className="w-8 h-8 text-lime-400" />
            },
            {
              title: "Reliability First",
              desc: "Before any tuning is carried out, vehicles are checked to ensure they are in good health.",
              icon: <ShieldCheck className="w-8 h-8 text-lime-400" />
            },
            {
              title: "Local Service",
              desc: "BF TUNING operates from a dedicated workshop in Lifford, Donegal, serving customers across the surrounding areas.",
              icon: <MapPin className="w-8 h-8 text-lime-400" />
            }
          ].map((item, i) => (
            <div key={i} className="p-10 bg-zinc-900 border border-zinc-800 rounded-2xl">
              <div className="mb-6">{item.icon}</div>
              <h3 className="text-2xl font-black italic uppercase text-white mb-4">{item.title}</h3>
              <p className="text-zinc-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
