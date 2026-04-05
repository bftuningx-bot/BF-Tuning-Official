import React from 'react';
import { motion } from 'motion/react';
import { ShieldAlert } from 'lucide-react';

const Disclaimer: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <ShieldAlert className="w-12 h-12 text-lime-400" />
          <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white">
            Disclaimer
          </h2>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 text-zinc-400 leading-relaxed">
          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Performance & Reliability</h3>
            <p>
              ECU remapping involves modifying the software that controls your engine. While BF TUNING takes every precaution to ensure that all tuning is performed within safe mechanical limits, increasing the power and torque of an engine can place additional stress on mechanical components.
            </p>
            <p>
              By choosing to have your vehicle remapped, you acknowledge that any pre-existing mechanical issues may be exacerbated by the increase in performance. BF TUNING is not responsible for mechanical failures of components that were already worn or faulty prior to tuning.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Warranty & Insurance</h3>
            <p>
              Modifying your vehicle's ECU may void your manufacturer's warranty. It is the responsibility of the vehicle owner to check with their manufacturer or dealer regarding warranty implications.
            </p>
            <p>
              You are also required by law to inform your insurance provider of any modifications made to your vehicle. Failure to do so may result in your insurance policy being invalidated.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Emissions & Legality</h3>
            <p>
              Certain modifications, such as DPF or EGR deletes, are intended for off-road or track use only. It is the owner's responsibility to ensure their vehicle complies with local road laws and emissions regulations. BF TUNING does not condone the illegal use of modified vehicles on public roads.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Results</h3>
            <p>
              Performance gains (BHP and Torque) quoted are estimates based on similar vehicles we have tuned. Actual results may vary depending on the condition of the vehicle, fuel quality, and environmental factors.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
