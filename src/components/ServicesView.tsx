import React, { useState } from 'react';
import {
  FileText,
  CheckCircle2,
  Calculator,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldCheck,
  Building2,
  Receipt,
  Users,
  Briefcase,
  HeartHandshake,
  Info,
  Clock
} from 'lucide-react';
import { PageId } from '../types';
import { FIRM_INFO, PRACTICE_AREAS, FEE_PACKAGES } from '../data/lawFirmData';

interface ServicesViewProps {
  onNavigate: (page: PageId) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({ onNavigate }) => {
  const [selectedTab, setSelectedTab] = useState<string>('all');
  const [expandedArea, setExpandedArea] = useState<string | null>('civile');

  // Interactive Fee Calculator State
  const [calcService, setCalcService] = useState<string>('consulenza');
  const [calcUrgency, setCalcUrgency] = useState<string>('standard');
  const [calcMode, setCalcMode] = useState<string>('studio');

  const filteredAreas = selectedTab === 'all'
    ? PRACTICE_AREAS
    : PRACTICE_AREAS.filter((area) => area.id === selectedTab);

  // Practice area icon helper
  const getAreaIcon = (id: string) => {
    switch (id) {
      case 'civile': return <Users className="w-5 h-5 text-emerald-400" />;
      case 'commerciale': return <Briefcase className="w-5 h-5 text-emerald-400" />;
      case 'tributario': return <Receipt className="w-5 h-5 text-emerald-400" />;
      case 'bancario': return <Building2 className="w-5 h-5 text-emerald-400" />;
      case 'privacy': return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'noprofit': return <HeartHandshake className="w-5 h-5 text-emerald-400" />;
      default: return <FileText className="w-5 h-5 text-emerald-400" />;
    }
  };

  // Fee calculation logic
  const calculateEstimatedFee = () => {
    let base = 150;
    if (calcService === 'parere') base = 350;
    if (calcService === 'contratto') base = 280;
    if (calcService === 'contenzioso') base = 600;
    if (calcService === 'privacy_audit') base = 400;

    let multiplier = 1.0;
    if (calcUrgency === 'urgente') multiplier = 1.3; // +30% for 24h urgency

    let discount = 0;
    if (calcMode === 'online') discount = 20; // €20 reduction for online videoconsultation

    const subtotal = Math.max(100, Math.round(base * multiplier - discount));
    const cpaSpese = Math.round(subtotal * 0.15); // 15% spese generali
    const totalEst = subtotal + cpaSpese;

    return {
      subtotal,
      cpaSpese,
      totalEst,
    };
  };

  const est = calculateEstimatedFee();

  const handleRequestCalculatedQuote = () => {
    const serviceNameMap: Record<string, string> = {
      consulenza: 'Prima Consulenza Iniziale',
      parere: 'Parere Legale Scritto',
      contratto: 'Redazione / Revisione Contratto',
      contenzioso: 'Avvio Pratica / Contenzioso Civile',
      privacy_audit: 'Audit Privacy & GDPR',
    };

    const text = `Buongiorno Studio Legale Corallini Garampi,
Vorrei richiedere un preventivo scritto basato sulla stima della Web App:
• Servizio: ${serviceNameMap[calcService] || calcService}
• Urgenza: ${calcUrgency === 'urgente' ? 'Urgente (24-48h)' : 'Standard'}
• Modalità: ${calcMode === 'online' ? 'Videoconsulenza Online' : 'In Studio (Genova/Milano)'}
• Stima indicativa: ~€ ${est.totalEst},00 (Spese incluse)`;

    const url = `https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6 pb-2">
      {/* Title Header */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
        <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest block">
          Servizi & Tariffe Trasparenti
        </span>
        <h2 className="text-xl font-extrabold text-slate-100 font-['Playfair_Display',serif]">
          Competenze Specialistiche e Prevedibilità dei Costi
        </h2>
        <p className="text-xs text-slate-300 leading-relaxed font-normal">
          Lo Studio offre assistenza legale sia per singoli incarichi sia in regime di consulenza continuativa d'impresa a tariffa concordata.
        </p>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
        <button
          onClick={() => setSelectedTab('all')}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
            selectedTab === 'all'
              ? 'bg-emerald-500 text-slate-950 shadow-sm'
              : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
          }`}
        >
          Tutte le Aree
        </button>
        {PRACTICE_AREAS.map((area) => (
          <button
            key={area.id}
            onClick={() => setSelectedTab(area.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
              selectedTab === area.id
                ? 'bg-emerald-500 text-slate-950 shadow-sm'
                : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
            }`}
          >
            {area.title.split('&')[0]}
          </button>
        ))}
      </div>

      {/* Practice Areas Detailed Cards */}
      <div className="space-y-3">
        {filteredAreas.map((area) => {
          const isExpanded = expandedArea === area.id;
          return (
            <div
              key={area.id}
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 transition-all"
            >
              <div
                onClick={() => setExpandedArea(isExpanded ? null : area.id)}
                className="flex items-start justify-between gap-3 cursor-pointer group"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2.5 rounded-xl bg-slate-800 border border-slate-700/60 shrink-0 group-hover:border-emerald-500/40 transition-colors">
                    {getAreaIcon(area.id)}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-extrabold text-sm text-slate-100">{area.title}</h3>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">{area.shortDesc}</p>
                  </div>
                </div>
                <button className="p-1 rounded-lg text-slate-400 group-hover:text-emerald-400 transition-colors">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>

              {isExpanded && (
                <div className="pt-2 border-t border-slate-800/80 space-y-3 animate-in fade-in duration-150">
                  <p className="text-xs text-slate-300 leading-relaxed">{area.fullDesc}</p>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider block">
                      Principali Attività e Ambiti:
                    </span>
                    <ul className="grid grid-cols-1 gap-1 text-xs">
                      {area.subCategories.map((sub, idx) => (
                        <li key={idx} className="flex items-center gap-2 text-slate-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{sub}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {area.startingFee && (
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                      <span className="text-slate-400 text-[11px]">Tariffa orientativa iniziale:</span>
                      <span className="font-extrabold text-emerald-400">{area.startingFee}</span>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Fee Packages */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
            Pacchetti e Convenzioni
          </h3>
          <span className="text-[10px] text-slate-400">Trasparenza al 100%</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          {FEE_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="p-4 rounded-2xl bg-slate-900 border border-slate-800 relative space-y-3 hover:border-slate-700 transition-colors"
            >
              {pkg.badge && (
                <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-[9px] font-black uppercase tracking-wider">
                  {pkg.badge}
                </span>
              )}

              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{pkg.category}</span>
                <h4 className="font-extrabold text-sm text-slate-100 mt-0.5">{pkg.name}</h4>
                <div className="mt-1 text-base font-extrabold text-emerald-400">{pkg.price}</div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">{pkg.description}</p>

              <div className="space-y-1 pt-1 border-t border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 block">Cosa comprende:</span>
                <ul className="space-y-1 text-xs">
                  {pkg.included.map((inc, i) => (
                    <li key={i} className="flex items-center gap-1.5 text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"></span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onNavigate('contatti')}
                id={`btn-pkg-book-${pkg.id}`}
                className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs border border-slate-700 transition-colors cursor-pointer"
              >
                Richiedi Questo Servizio
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Transparent Fee Estimator */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-emerald-500/30 space-y-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase text-emerald-400 tracking-wider">
            <Calculator className="w-4 h-4" />
            <span>Calcolatore Trasparente delle Tariffe</span>
          </div>
          <h3 className="text-base font-extrabold text-slate-100">
            Calcola la Stima Orientativa del Tuo Caso
          </h3>
          <p className="text-xs text-slate-400">
            Seleziona la tipologia di prestazione per visualizzare una stima indicativa chiara. Il preventivo formale vincolante verrà sempre rilasciato per iscritto dopo l'esame della documentazione.
          </p>
        </div>

        <div className="space-y-3 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1">Tipologia di Incarico</label>
            <select
              value={calcService}
              onChange={(e) => setCalcService(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
            >
              <option value="consulenza">Prima Consulenza Orientativa (45-60 min)</option>
              <option value="parere">Parere Legale Scritto Circostanziato</option>
              <option value="contratto">Redazione o Revisione Contratto</option>
              <option value="contenzioso">Pratica Giudiziale / Recupero Crediti Iniziale</option>
              <option value="privacy_audit">Audit GDPR & Adeguamento Privacy</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Tempistica / Urgenza</label>
              <select
                value={calcUrgency}
                onChange={(e) => setCalcUrgency(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="standard">Standard (3-5 giorni lavorativi)</option>
                <option value="urgente">Urgente (24-48 ore)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Modalità Incontro</label>
              <select
                value={calcMode}
                onChange={(e) => setCalcMode(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
              >
                <option value="studio">In Studio (Genova / Milano)</option>
                <option value="online">Videoconsulenza Online (-€ 20)</option>
              </select>
            </div>
          </div>

          {/* Result Card */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-slate-400">Onorario base stimato:</span>
              <span className="font-semibold text-slate-200">€ {est.subtotal},00</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="flex items-center gap-1">
                <Info className="w-3 h-3 text-emerald-400" />
                Spese generali stimate (15%):
              </span>
              <span>€ {est.cpaSpese},00</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="font-bold text-xs text-slate-100">Totale Indicativo Stimato:</span>
              <span className="font-black text-base text-emerald-400">~ € {est.totalEst},00</span>
            </div>
          </div>

          <button
            onClick={handleRequestCalculatedQuote}
            id="btn-calc-send-wa"
            className="w-full py-3 rounded-2xl font-bold text-xs bg-emerald-500 text-slate-950 flex items-center justify-center gap-2 hover:bg-emerald-400 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Richiedi Preventivo Scritto per Questa Stima</span>
          </button>
        </div>
      </div>
    </div>
  );
};
