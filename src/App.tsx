import React, { useState, useEffect } from 'react';
import { PageId } from './types';
import { Header } from './components/Header';
import { NavigationDrawer } from './components/NavigationDrawer';
import { BottomNavBar } from './components/BottomNavBar';
import { HomeView } from './components/HomeView';
import { ServicesView } from './components/ServicesView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { AiAssistantView } from './components/AiAssistantView';
import { FIRM_INFO } from './data/lawFirmData';
import { MessageSquare, PhoneCall } from 'lucide-react';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('home');
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-['Plus_Jakarta_Sans',sans-serif] selection:bg-emerald-500 selection:text-slate-950">
      {/* Top Header */}
      <Header
        isMenuOpen={isMenuOpen}
        onToggleMenu={() => setIsMenuOpen(!isMenuOpen)}
        onNavigateHome={() => handleNavigate('home')}
      />

      {/* Slide Drawer Menu */}
      <NavigationDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activePage={activePage}
        onNavigate={handleNavigate}
      />

      {/* Main Content View Container (Mobile First Layout) */}
      <main className="flex-1 w-full max-w-md sm:max-w-lg md:max-w-xl mx-auto px-3.5 py-4 pb-28 space-y-6">
        {activePage === 'home' && <HomeView onNavigate={handleNavigate} />}
        {activePage === 'servizi' && <ServicesView onNavigate={handleNavigate} />}
        {activePage === 'chi-siamo' && <AboutView />}
        {activePage === 'contatti' && <ContactView />}
        {activePage === 'assistente-ai' && <AiAssistantView />}
      </main>

      {/* Floating Emergency WhatsApp Button */}
      <div className="fixed bottom-16 right-3.5 z-30">
        <a
          href={`https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent('Salve Studio Legale Corallini Garampi, desidero un contatto rapido.')}`}
          target="_blank"
          rel="noopener noreferrer"
          id="btn-floating-wa"
          className="w-12 h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center shadow-2xl shadow-emerald-500/40 hover:scale-110 active:scale-95 transition-all"
          title="WhatsApp Diretto"
        >
          <MessageSquare className="w-6 h-6 fill-current" />
        </a>
      </div>

      {/* Fixed Bottom Navigation Bar */}
      <BottomNavBar activePage={activePage} onNavigate={handleNavigate} />
    </div>
  );
}
