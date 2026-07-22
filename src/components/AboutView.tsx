import React, { useState } from 'react';
import {
  Award,
  GraduationCap,
  BookOpen,
  Building,
  ShieldCheck,
  CheckCircle,
  MapPin,
  ExternalLink,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { FIRM_INFO, QUALIFICATIONS, PUBLICATIONS, OFFICES } from '../data/lawFirmData';

export const AboutView: React.FC = () => {
  const [showAllPubs, setShowAllPubs] = useState(false);
  const [selectedPubCategory, setSelectedPubCategory] = useState<string>('All');

  const pubCategories = ['All', 'Digital & Privacy', 'Diritto Tributario', 'Diritto Bancario', 'Successioni'];

  const filteredPubs = PUBLICATIONS.filter((pub) => {
    if (selectedPubCategory === 'All') return true;
    return pub.category === selectedPubCategory;
  });

  const displayedPubs = showAllPubs ? filteredPubs : filteredPubs.slice(0, 4);

  return (
    <div className="space-y-6 pb-2">
      {/* Lawyer Profile Header */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-emerald-500/40 shrink-0 bg-slate-950 relative shadow-md">
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80"
              alt="Avv. Francesco Corallini Garampi"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="absolute bottom-1 right-1 p-1 bg-emerald-500 text-slate-950 rounded-lg" title="Cassazionista">
              <Award className="w-3.5 h-3.5" />
            </span>
          </div>

          <div className="space-y-1.5 min-w-0">
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider">
              Fondatore dal 2013
            </span>
            <h2 className="text-lg font-extrabold text-slate-100 font-['Playfair_Display',serif]">
              {FIRM_INFO.founder}
            </h2>
            <p className="text-xs font-bold text-emerald-400">{FIRM_INFO.title}</p>
            <p className="text-[11px] text-slate-400">
              Iscritto all'Albo dell'Ordine degli Avvocati di Ancona • Patrocinante dinanzi alle Giurisdizioni Superiori (Corte di Cassazione)
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 leading-relaxed pt-2 border-t border-slate-800">
          L’Avv. Francesco Corallini Garampi esercita la professione occupandosi di diritto civile, commerciale, tributario, bancario e data protection. È consulente legale di numerose aziende su scala nazionale, operando principalmente in Liguria (Genova), Lombardia (Milano) e Marche.
        </p>

        {/* CIPP/E Highlight */}
        <div className="p-3.5 rounded-2xl bg-slate-950 border border-emerald-500/30 flex items-center gap-3">
          <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400 shrink-0">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="text-xs space-y-0.5">
            <h4 className="font-extrabold text-slate-100">Certificazione CIPP/E (IAPP)</h4>
            <p className="text-[11px] text-slate-400 leading-snug">
              Certified Information Privacy Professional / Europe conformemente alla norma ISO 17024:2012. DPO e docente in materia di protezione dati personali e GDPR.
            </p>
          </div>
        </div>
      </div>

      {/* Qualifications & Education */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 px-1">
          <GraduationCap className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
            Formazione e Titoli Specialistici
          </h3>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2.5">
          {QUALIFICATIONS.map((qual, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300 border-b border-slate-800/60 pb-2.5 last:border-0 last:pb-0">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-snug">{qual}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Publications & Articles */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-emerald-400" />
            <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
              Pubblicazioni & Articoli
            </h3>
          </div>
          <span className="text-[10px] text-slate-400">Il Sole 24 Ore, Altalex, ANDIP</span>
        </div>

        {/* Category filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {pubCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedPubCategory(cat)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-colors cursor-pointer ${
                selectedPubCategory === cat
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-2">
          {displayedPubs.map((pub, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-1 hover:border-slate-700 transition-colors">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-black uppercase text-emerald-400 px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  {pub.publisher} ({pub.year})
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{pub.category}</span>
              </div>
              <h4 className="font-extrabold text-xs text-slate-100 leading-snug pt-0.5">
                "{pub.title}"
              </h4>
            </div>
          ))}
        </div>

        {filteredPubs.length > 4 && (
          <button
            onClick={() => setShowAllPubs(!showAllPubs)}
            className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-300 border border-slate-800 flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>{showAllPubs ? 'Mostra Meno' : `Mostra Altre ${filteredPubs.length - 4} Pubblicazioni`}</span>
            {showAllPubs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Offices Locations Card */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center gap-2">
          <Building className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
            Le Nostre Sedi Operative
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {OFFICES.map((office, idx) => (
            <div key={idx} className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-100">{office.city}</span>
                {office.isPrimary && (
                  <span className="text-[9px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500 text-slate-950">
                    Sede Principale
                  </span>
                )}
              </div>
              <p className="text-slate-300 font-medium flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>{office.address}, {office.postalCode}</span>
              </p>
              <p className="text-slate-400 text-[11px]">Tel: {office.phone}</p>
              <p className="text-slate-400 text-[11px]">Orari: {office.hours}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
