import React, { useEffect, useRef } from 'react';

const TuningWidget: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      // Clear any existing content
      containerRef.current.innerHTML = '';
      
      const script = document.createElement('script');
      script.src = "https://portal.bensky.co.uk/w.php?id=1825&js=1&color=a6ff00&buttontext=050505&differencecolor=7ff91a";
      script.async = true;
      
      containerRef.current.appendChild(script);
    }
  }, []);

  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter text-white mb-4">
            Performance <span className="text-lime-400">Stats</span>
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            Check the potential gains for your vehicle with our professional remapping services.
          </p>
        </div>
        
        <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-4 md:p-8 min-h-[400px] flex items-center justify-center overflow-hidden">
          <div ref={containerRef} className="w-full tuning-widget-container">
            {/* The script will inject the widget here */}
            <div className="text-zinc-600 text-sm font-bold animate-pulse uppercase tracking-widest">
              Loading Performance Data...
            </div>
          </div>
        </div>
      </div>
      
      <style>{`
        .tuning-widget-container iframe {
          width: 100% !important;
          border: none !important;
          border-radius: 1rem !important;
        }
        /* Custom styling for the injected widget if needed */
        #bensky_widget {
          background: transparent !important;
        }
      `}</style>
    </section>
  );
};

export default TuningWidget;
