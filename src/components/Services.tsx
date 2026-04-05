import React from 'react';
import { motion } from 'motion/react';
import { Zap, Gauge, Settings2, Cpu, CheckCircle2, Leaf } from 'lucide-react';

const Services: React.FC = () => {
  const services = [
    {
      title: "Stage 1 Remap",
      desc: "Designed for a standard vehicle with no hardware modifications. Increases power and torque while improving fuel economy.",
      icon: <Zap className="w-10 h-10 text-lime-400" />,
      benefits: ["Increased BHP", "Improved Torque", "Better Throttle Response", "Improved Fuel Economy"]
    },
    {
      title: "Stage 2 Tuning",
      desc: "Requires hardware upgrades (intake, exhaust, intercooler). Optimized software to make the most of your modifications.",
      icon: <Gauge className="w-10 h-10 text-red-500" />,
      benefits: ["Maximum Safe Power", "Custom Software Calibration", "Hardware Integration", "Enhanced Sound"]
    },
    {
      title: "DSG Tuning",
      desc: "Optimized gearbox software for faster shifts, improved torque limits, and better launch control.",
      icon: <Settings2 className="w-10 h-10 text-purple-500" />,
      benefits: ["Faster Shift Times", "Increased Torque Limits", "Improved Launch Control", "Optimized Shift Points"]
    },
    {
      title: "Eco Remap",
      desc: "Specifically designed to improve fuel economy and reduce emissions. Ideal for high-mileage drivers and fleet vehicles.",
      icon: <Leaf className="w-10 h-10 text-lime-400" />,
      benefits: ["Maximum Fuel Savings", "Reduced Carbon Footprint", "Smoother Power Delivery", "Lower Running Costs"]
    },
    {
      title: "Diagnostics",
      desc: "Professional vehicle diagnostics to identify engine faults, clear codes, and log live data.",
      icon: <Cpu className="w-10 h-10 text-cyan-500" />,
      benefits: ["Fault Code Reading", "Live Data Logging", "System Health Checks", "Component Testing"]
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
            Our <span className="text-lime-400">Services</span>
          </motion.h2>
          <div className="w-24 h-1.5 bg-lime-500 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`p-10 bg-zinc-900 border border-zinc-800 rounded-2xl hover:border-lime-400/30 transition-all group ${
                i === services.length - 1 && services.length % 2 !== 0 ? 'md:col-span-2' : ''
              }`}
            >
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0 p-4 bg-zinc-800 rounded-xl h-fit group-hover:bg-lime-400/10 transition-colors">
                  {service.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-black italic uppercase text-white mb-4">{service.title}</h3>
                  <p className="text-zinc-400 leading-relaxed mb-8">{service.desc}</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {service.benefits.map((benefit, j) => (
                      <div key={j} className="flex items-center gap-2 text-sm font-bold uppercase italic text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-lime-400" />
                        {benefit}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
