import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Loader2, Zap } from 'lucide-react';
import { generateScreensaver } from '../services/imageService';

const Screensaver = () => {
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const url = await generateScreensaver();
        setImageUrl(url);
      } catch (error) {
        console.error("Failed to generate image:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchImage();
  }, []);

  const handleDownload = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = 'BF-TUNING-Screensaver.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8"
      >
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-2 bg-lime-400 rounded-lg">
            <Zap className="w-6 h-6 text-black fill-black" />
          </div>
          <span className="text-2xl font-black italic uppercase tracking-tighter text-white">
            BF <span className="text-lime-400">Tuning</span>
          </span>
        </div>
        <h1 className="text-3xl font-black italic uppercase text-white mb-2">
          Laptop <span className="text-lime-400">Screensaver</span>
        </h1>
        <p className="text-zinc-400">High-resolution 4K wallpaper for your professional photos.</p>
      </motion.div>

      <div className="relative w-full max-w-4xl aspect-video bg-zinc-900 rounded-2xl border border-zinc-800 overflow-hidden flex items-center justify-center">
        {loading ? (
          <div className="flex flex-col items-center gap-4">
            <Loader2 className="w-12 h-12 text-lime-400 animate-spin" />
            <p className="text-zinc-500 font-bold uppercase italic tracking-widest animate-pulse">Generating 4K Image...</p>
          </div>
        ) : imageUrl ? (
          <>
            <img src={imageUrl} alt="BF Tuning Screensaver" className="w-full h-full object-contain" />
            <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-8 py-4 bg-lime-400 text-black font-black italic uppercase rounded-sm hover:bg-white transition-colors"
              >
                <Download className="w-5 h-5" />
                Download 4K Image
              </button>
            </div>
          </>
        ) : (
          <p className="text-red-500 font-bold uppercase italic">Failed to generate image. Please try again.</p>
        )}
      </div>

      {!loading && imageUrl && (
        <button
          onClick={handleDownload}
          className="mt-8 flex items-center gap-2 px-8 py-4 bg-zinc-900 text-white font-black italic uppercase rounded-sm border border-zinc-800 hover:border-lime-400 transition-colors md:hidden"
        >
          <Download className="w-5 h-5" />
          Download Image
        </button>
      )}
    </div>
  );
};

export default Screensaver;
