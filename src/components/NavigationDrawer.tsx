import React from 'react';
import { X, Home, FileText, UserCheck, PhoneCall, Bot, MapPin, Phone, MessageSquare, ArrowRight, ShieldAlert } from 'lucide-react';
import { PageId } from '../types';
import { FIRM_INFO, OFFICES } from '../data/lawFirmData';

interface NavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const NavigationDrawer: React.FC<NavigationDrawerProps> = ({
  isOpen,
  onClose,
  activePage,
  onNavigate,
}) => {
  if (!isOpen) return null;

  const navItems: { id: PageId; label: string; icon: React.ReactNode; desc: string }[] = [
    {
      id: 'home',
      label: 'Home',
      icon: <Home className="w-4 h-4 text-emerald-400" />,
      desc: 'Panoramica, Trasparenza e Aree di Competenza',
    },
    {
      id: 'servizi',
      label: 'Servizi e Tariffe',
      icon: <FileText className="w-4 h-4 text-emerald-400" />,
      desc: 'Specializzazioni, Pacchetti e Calcolatore Preventivi',
    },
    {
      id: 'chi-siamo',
      label: 'Chi Siamo',
      icon: <UserCheck className="w-4 h-4 text-emerald-400" />,
      desc: 'Profilo dell’Avv. Corallini Garampi, Qualifiche e Pubblicazioni',
    },
    {
      id: 'contatti',
      label: 'Contatti & Prenotazioni',
      icon: <PhoneCall className="w-4 h-4 text-emerald-400" />,
      desc: 'Prenota a Genova, Milano o in Videoconsulenza',
    },
    {
      id: 'assistente-ai',
      label: 'Assistente Legale AI',
      icon: <Bot className="w-4 h-4 text-emerald-400" />,
      desc: 'Orientamento giuridico preliminare immediato',
    },
  ];

  const whatsappUrl = `https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent(
    'Richiesta appuntamento da Web App - Studio Legale Corallini Garampi'
  )}`;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-xl p-5 flex flex-col justify-between overflow-y-auto animate-in fade-in duration-200">
      <div className="space-y-5 max-w-lg mx-auto w-full">
        {/* Top bar in drawer */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
          <div>
            <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest block">
              Navigazione Web App
            </span>
            <h2 className="text-base font-extrabold text-slate-100">{FIRM_INFO.name}</h2>
          </div>
          <button
            onClick={onClose}
            id="btn-drawer-close"
            className="p-2.5 rounded-full bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700 transition-colors cursor-pointer"
            aria-label="Chiudi menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav Items */}
        <nav className="space-y-2.5">
          {navItems.map((item, idx) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  onClose();
                }}
                id={`btn-drawer-nav-${item.id}`}
                className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                  isActive
                    ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-300 font-extrabold shadow-sm'
                    : 'bg-slate-900/60 hover:bg-slate-800/80 border-slate-800 text-slate-200 font-semibold'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`p-2 rounded-xl shrink-0 ${isActive ? 'bg-emerald-500/20' : 'bg-slate-800'}`}>
                    {item.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-500 font-mono font-bold">0{idx + 1}</span>
                      <span className="text-sm font-bold truncate">{item.label}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-normal truncate mt-0.5">{item.desc}</p>
                  </div>
                </div>
                <ArrowRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'text-emerald-400 translate-x-1' : 'text-slate-600'}`} />
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Info Box */}
      <div className="max-w-lg mx-auto w-full pt-6 mt-6 border-t border-slate-800/80 space-y-3">
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs space-y-2">
          <div className="flex items-center gap-2 text-slate-300">
            <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate"><strong>Genova:</strong> {OFFICES[0].address}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate"><strong>Tel:</strong> {FIRM_INFO.primaryPhone}</span>
          </div>
          <div className="flex items-center gap-2 text-slate-300">
            <ShieldAlert className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate"><strong>PEC:</strong> {FIRM_INFO.pec}</span>
          </div>
        </div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          id="btn-drawer-whatsapp-large"
          className="w-full py-3.5 rounded-2xl font-bold text-xs text-center flex items-center justify-center gap-2 bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/10 hover:bg-emerald-400 transition-transform active:scale-95"
        >
          <MessageSquare className="w-4 h-4 fill-current" />
          <span>Contatta lo Studio su WhatsApp</span>
        </a>
      </div>
    </div>
  );
};
