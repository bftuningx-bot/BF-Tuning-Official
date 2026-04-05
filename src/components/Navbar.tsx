import React from 'react';
import { Gauge, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex flex-col -space-y-1.5 ${className}`}>
      <div className="flex items-center font-black italic tracking-tighter text-3xl md:text-4xl leading-none">
        <span className="text-lime-400">BF</span>
        <span className="text-white ml-1">TUNING</span>
      </div>
      <div className="text-[8px] md:text-[10px] text-zinc-500 font-bold tracking-[0.35em] uppercase pl-1">
        Performance Remapping
      </div>
    </div>
  );
};

const Navbar: React.FC<NavbarProps> = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = React.useState(false);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Advanced Options', id: 'advanced' },
    { name: 'About Us', id: 'about' },
    { name: 'Contact Us', id: 'contact' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-black/90 backdrop-blur-sm border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentPage('home')}
          >
            <Logo className="h-10 md:h-12 w-auto" />
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8 text-sm font-bold uppercase tracking-widest">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className={`transition-colors hover:text-lime-400 ${
                  currentPage === link.id ? 'text-lime-400' : 'text-zinc-300'
                }`}
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage('contact')}
              className="px-6 py-2 bg-lime-500 hover:bg-lime-600 text-black rounded transition-all"
            >
              Book Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-zinc-400 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-zinc-900 border-b border-zinc-800 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id);
                    setIsOpen(false);
                  }}
                  className={`block w-full text-left py-2 text-lg font-bold uppercase italic ${
                    currentPage === link.id ? 'text-lime-400' : 'text-zinc-300'
                  }`}
                >
                  {link.name}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
