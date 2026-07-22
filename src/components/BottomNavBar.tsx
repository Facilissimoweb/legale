import React from 'react';
import { Home, FileText, UserCheck, PhoneCall, Bot } from 'lucide-react';
import { PageId } from '../types';

interface BottomNavBarProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ activePage, onNavigate }) => {
  const tabs: { id: PageId; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Home', icon: <Home className="w-4 h-4" /> },
    { id: 'servizi', label: 'Servizi', icon: <FileText className="w-4 h-4" /> },
    { id: 'chi-siamo', label: 'Chi Siamo', icon: <UserCheck className="w-4 h-4" /> },
    { id: 'contatti', label: 'Contatti', icon: <PhoneCall className="w-4 h-4" /> },
    { id: 'assistente-ai', label: 'AI Legal', icon: <Bot className="w-4 h-4" /> },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-xl border-t border-slate-800/90 py-1.5 px-2 max-w-md mx-auto shadow-2xl">
      <div className="flex justify-around items-center">
        {tabs.map((tab) => {
          const isActive = activePage === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              id={`nav-bottom-${tab.id}`}
              className={`flex-1 py-1.5 px-1 rounded-xl text-center flex flex-col items-center gap-1 transition-all cursor-pointer ${
                isActive
                  ? 'bg-emerald-500/20 text-emerald-400 font-extrabold shadow-sm scale-105'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              <div className={isActive ? 'text-emerald-400' : 'text-slate-400'}>
                {tab.icon}
              </div>
              <span className="text-[10px] tracking-tight truncate max-w-[68px]">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
