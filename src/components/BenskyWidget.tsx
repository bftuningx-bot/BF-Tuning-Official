import React, { useEffect, useRef } from 'react';

const BenskyWidget: React.FC = () => {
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
    <div className="w-full py-12">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h3 className="text-2xl md:text-4xl font-black italic uppercase tracking-tighter text-white mb-4">
            Vehicle <span className="text-lime-400">Stats</span> & Calculator
          </h3>
          <p className="text-zinc-400">
            Check the potential gains for your specific vehicle using our professional remapping database.
          </p>
        </div>
        <div 
          ref={containerRef} 
          className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-4 md:p-8 min-h-[600px] flex items-center justify-center"
        >
          <div className="text-zinc-500 font-bold animate-pulse uppercase tracking-widest italic">
            Loading Stats Database...
          </div>
        </div>
      </div>
    </div>
  );
};

export default BenskyWidget;
