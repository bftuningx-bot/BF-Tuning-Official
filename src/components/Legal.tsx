import React from 'react';
import { motion } from 'motion/react';
import { Scale } from 'lucide-react';

const Legal: React.FC = () => {
  return (
    <div className="pt-32 pb-24 bg-zinc-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4 mb-12">
          <Scale className="w-12 h-12 text-lime-400" />
          <h2 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white">
            Legal <span className="text-lime-400">Pages</span>
          </h2>
        </div>

        <div className="prose prose-invert max-w-none space-y-12 text-zinc-400 leading-relaxed">
          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Privacy Policy</h3>
            <p>
              At BF TUNING, we take your privacy seriously. We only collect the information necessary to provide our services, such as your name, contact details, and vehicle information.
            </p>
            <p>
              Your data is stored securely and is never shared with third parties for marketing purposes. We use your information solely for communication regarding your booking and to maintain a record of the work performed on your vehicle.
            </p>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Terms of Service</h3>
            <p>
              By booking a service with BF TUNING, you agree to our terms and conditions. All work is performed at our Lifford-based workshop.
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li>A full health check is performed prior to any tuning. If the vehicle is found to be mechanically unsound, we reserve the right to refuse service.</li>
              <li>Payment is due upon completion of the service unless otherwise agreed.</li>
              <li>We provide a lifetime software warranty on all our remaps. This covers the software itself, not mechanical components.</li>
              <li>Any software updates performed by a main dealer that overwrite our remap are not covered under warranty, but we can re-apply the remap for a small fee.</li>
            </ul>
          </section>

          <section>
            <h3 className="text-2xl font-bold text-white uppercase italic mb-4">Cookie Policy</h3>
            <p>
              Our website uses minimal cookies to ensure basic functionality and to analyze site traffic. We do not use tracking cookies for advertising.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Legal;
