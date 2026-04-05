/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Services from './components/Services';
import AdvancedOptions from './components/AdvancedOptions';
import About from './components/About';
import Contact from './components/Contact';
import Disclaimer from './components/Disclaimer';
import Legal from './components/Legal';
import WhatsAppButton from './components/WhatsAppButton';
import ComingSoon from './components/ComingSoon';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  // Check for preview mode in URL or localStorage
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('preview') === 'true' || localStorage.getItem('bf_preview') === 'true') {
      setIsPreviewMode(true);
    }
  }, []);

  const enablePreview = () => {
    setIsPreviewMode(true);
    localStorage.setItem('bf_preview', 'true');
  };

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={setCurrentPage} />;
      case 'services':
        return <Services />;
      case 'advanced':
        return <AdvancedOptions setCurrentPage={setCurrentPage} />;
      case 'about':
        return <About />;
      case 'contact':
        return <Contact />;
      case 'disclaimer':
        return <Disclaimer />;
      case 'legal':
        return <Legal />;
      default:
        return <Home setCurrentPage={setCurrentPage} />;
    }
  };

  if (!isPreviewMode) {
    return <ComingSoon onPreview={enablePreview} />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-brand/30">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main>
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />
      <WhatsAppButton />
      <SpeedInsights />
    </div>
  );
}
