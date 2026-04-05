import React from 'react';
import { Gauge, Phone, Mail, MapPin, Clock } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={`flex flex-col -space-y-1 ${className}`}>
      <div className="flex items-center font-black italic tracking-tighter text-2xl leading-none">
        <span className="text-lime-400">BF</span>
        <span className="text-white ml-1">TUNING</span>
      </div>
      <div className="text-[7px] text-zinc-500 font-bold tracking-[0.3em] uppercase">
        Performance Remapping
      </div>
    </div>
  );
};

const Footer: React.FC<FooterProps> = ({ setCurrentPage }) => {
  return (
    <footer className="bg-black border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
              <Logo className="h-8 md:h-10 w-auto" />
            </div>
            <p className="text-zinc-400 text-sm leading-relaxed">
              Professional ECU remapping and performance tuning in Lifford. 
              Unlock your engine's true potential safely and reliably.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Contact</h4>
            <ul className="space-y-3 text-zinc-400 text-sm">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-lime-400" />
                <a href="tel:00447517069632" className="hover:text-white transition-colors">0044 7517 069632</a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-4 h-4 flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[#25D366]">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <a href="https://wa.me/447517069632" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp Chat</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-lime-400" />
                <a href="mailto:bftuningx@gmail.com" className="hover:text-white transition-colors">bftuningx@gmail.com</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-lime-400" />
                <span>Lifford, Donegal</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Opening Hours</h4>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li className="flex justify-between">
                <span>Mon - Thur:</span>
                <span className="text-white">18:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Friday:</span>
                <span className="text-white">14:00 - 22:00</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span className="text-white">14:00 - 21:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span className="text-white italic">Limited</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-white font-bold uppercase tracking-widest text-sm">Legal</h4>
            <ul className="space-y-2 text-zinc-400 text-sm">
              <li><button onClick={() => setCurrentPage('disclaimer')} className="hover:text-white transition-colors">Disclaimer</button></li>
              <li><button onClick={() => setCurrentPage('legal')} className="hover:text-white transition-colors">Privacy Policy</button></li>
              <li><button onClick={() => setCurrentPage('legal')} className="hover:text-white transition-colors">Terms of Service</button></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-xs uppercase tracking-widest">
            © {new Date().getFullYear()} BF TUNING. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
