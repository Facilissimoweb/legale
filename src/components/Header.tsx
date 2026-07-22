import React from 'react';
import { Phone, MessageSquare, Menu, X, Scale } from 'lucide-react';
import { FIRM_INFO } from '../data/lawFirmData';

interface HeaderProps {
  onToggleMenu: () => void;
  isMenuOpen: boolean;
  onNavigateHome: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onToggleMenu, isMenuOpen, onNavigateHome }) => {
  const whatsappUrl = `https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent(
    'Buongiorno Studio Legale Corallini Garampi, vorrei richiedere informazioni per una consulenza.'
  )}`;

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/80 px-3.5 py-3 transition-all">
      <div className="max-w-2xl mx-auto flex items-center justify-between gap-2">
        {/* Brand & Logo */}
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
          id="btn-header-brand"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center shrink-0 group-hover:border-emerald-400 transition-colors">
            <Scale className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
              <h1 className="text-xs sm:text-sm font-extrabold text-slate-100 truncate tracking-tight">
                Studio Corallini Garampi
              </h1>
            </div>
            <p className="text-[10px] text-slate-400 font-medium truncate">
              Avvocato Cassazionista • Genova & Milano
            </p>
          </div>
        </button>

        {/* Quick Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* WhatsApp Direct */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-header-whatsapp"
            className="px-2.5 py-1.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-slate-950 text-xs font-bold flex items-center gap-1 shadow-sm transition-all hover:scale-105 active:scale-95"
            title="Contatta via WhatsApp"
          >
            <MessageSquare className="w-3.5 h-3.5 fill-current" />
            <span className="hidden sm:inline">WhatsApp</span>
          </a>

          {/* Quick Phone Call */}
          <a
            href={`tel:${FIRM_INFO.primaryPhone.replace(/\s+/g, '')}`}
            id="btn-header-phone"
            className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/60 transition-colors"
            title="Chiama lo Studio"
          >
            <Phone className="w-4 h-4 text-emerald-400" />
          </a>

          {/* Menu Drawer Toggle */}
          <button
            onClick={onToggleMenu}
            id="btn-header-menu-toggle"
            className="p-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/60 transition-colors cursor-pointer"
            aria-label="Apri menu"
          >
            {isMenuOpen ? <X className="w-4 h-4 text-emerald-400" /> : <Menu className="w-4 h-4 text-slate-200" />}
          </button>
        </div>
      </div>
    </header>
  );
};
