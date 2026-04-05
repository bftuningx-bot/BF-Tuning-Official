import React from 'react';
import { motion } from 'motion/react';
import { Settings, Activity, Wind, Wrench, Cpu } from 'lucide-react';

interface AdvancedOptionsProps {
  setCurrentPage: (page: string) => void;
}

const AdvancedOptions: React.FC<AdvancedOptionsProps> = ({ setCurrentPage }) => {
  const options = [
    {
      category: "Performance Features",
      items: ["Launch Control", "Hardcut Limiter", "Pop & Bang / Crackle Maps", "Anti-Lag"],
      icon: <Activity className="w-6 h-6 text-lime-400" />
    },
    {
      category: "Gearbox & Transmission",
      items: ["DSG Tuning", "ZF8 Tuning", "Torque Limit Removal", "Faster Shift Speeds"],
      icon: <Settings className="w-6 h-6 text-lime-400" />
    },
    {
      category: "Emissions Modifications",
      items: ["DPF Solutions", "EGR Solutions", "AdBlue Solutions", "O2/Lambda Delete"],
      icon: <Wind className="w-6 h-6 text-lime-400" />
    },
    {
      category: "Vehicle System Mods",
      items: ["Speed Limiter Removal", "Start/Stop Disable", "DTC Fault Code Delete", "Swirl Flap Delete"],
      icon: <Wrench className="w-6 h-6 text-lime-400" />
    }
  ];

  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white mb-6"
          >
            Advanced <span className="text-lime-400">Options</span>
          </motion.h2>
          <p className="text-zinc-400 max-w-2xl mx-auto text-lg">
            Specialised ECU software options to further customise your vehicle's performance and functionality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {options.map((option, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 bg-zinc-900 border border-zinc-800 rounded-xl"
            >
              <div className="w-12 h-12 bg-zinc-800 rounded flex items-center justify-center mb-6">
                {option.icon}
              </div>
              <h3 className="text-xl font-black italic uppercase text-white mb-6">{option.category}</h3>
              <ul className="space-y-4">
                {option.items.map((item, j) => (
                  <li key={j} className="text-zinc-400 text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-lime-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-12 bg-lime-500 rounded-3xl text-center">
          <h3 className="text-3xl font-black italic uppercase text-black mb-4">Specialised ECU Tuning</h3>
          <p className="text-zinc-900 max-w-2xl mx-auto mb-8 font-medium">
            Looking for something specific? We offer custom solutions for unique requirements. 
            Contact us to discuss your project.
          </p>
          <button 
            onClick={() => setCurrentPage('contact')}
            className="px-8 py-4 bg-black text-lime-400 font-black italic uppercase tracking-widest hover:bg-zinc-900 transition-all rounded"
          >
            Enquire Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdvancedOptions;
