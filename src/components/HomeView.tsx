import React, { useState } from 'react';
import {
  ShieldCheck,
  Scale,
  Award,
  Calendar,
  MessageSquare,
  ArrowRight,
  MapPin,
  Clock,
  Phone,
  FileCheck,
  ChevronRight,
  HelpCircle,
  Briefcase,
  Users,
  Building2,
  Receipt,
  HeartHandshake
} from 'lucide-react';
import { PageId } from '../types';
import { FIRM_INFO, OFFICES, PRACTICE_AREAS } from '../data/lawFirmData';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  // Booking Form State
  const [bkName, setBkName] = useState('');
  const [bkPhone, setBkPhone] = useState('');
  const [bkArea, setBkArea] = useState('Diritto Civile');
  const [bkLocation, setBkLocation] = useState<'Genova' | 'Milano' | 'Online (Videoconsulenza)'>('Genova');
  const [bkDate, setBkDate] = useState('');
  const [bkTime, setBkTime] = useState('');

  // Practice area icon helper
  const getAreaIcon = (id: string) => {
    switch (id) {
      case 'civile': return <Users className="w-5 h-5 text-emerald-400" />;
      case 'commerciale': return <Briefcase className="w-5 h-5 text-emerald-400" />;
      case 'tributario': return <Receipt className="w-5 h-5 text-emerald-400" />;
      case 'bancario': return <Building2 className="w-5 h-5 text-emerald-400" />;
      case 'privacy': return <ShieldCheck className="w-5 h-5 text-emerald-400" />;
      case 'noprofit': return <HeartHandshake className="w-5 h-5 text-emerald-400" />;
      default: return <Scale className="w-5 h-5 text-emerald-400" />;
    }
  };

  const handleWhatsAppBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bkName || !bkDate || !bkTime) return;

    const messageText = `Buongiorno Studio Legale Corallini Garampi,
Vorrei prenotare un appuntamento:
• Nome: ${bkName}
• Telefono: ${bkPhone || 'Non specificato'}
• Materia: ${bkArea}
• Sede desiderata: ${bkLocation}
• Data richiesta: ${bkDate}
• Ora richiesta: ${bkTime}`;

    const url = `https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent(messageText)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="space-y-6 pb-2">
      {/* Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
        <div className="aspect-[16/9] w-full relative overflow-hidden bg-slate-950">
          <img
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1200&q=80"
            alt="Studio Legale Corallini Garampi"
            className="w-full h-full object-cover opacity-35 hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent flex flex-col justify-end p-5">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-[10px] font-extrabold tracking-wider uppercase">
                <Award className="w-3 h-3" />
                <span>Avvocato Cassazionista • DPO Certificato CIPP/E</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-white leading-tight font-['Playfair_Display',serif]">
                Eccellenza e Trasparenza nel Diritto Civile & Commerciale
              </h2>
              <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed font-normal">
                Assistenza e consulenza legale a Genova e Milano. Garantiamo chiarezza preventiva sui costi e massima professionalità per ogni pratica.
              </p>
            </div>
          </div>
        </div>

        {/* Quick CTA strip inside hero */}
        <div className="p-3.5 bg-slate-900/90 border-t border-slate-800 grid grid-cols-2 gap-2">
          <a
            href={`https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent('Salve, desidero informazioni per un appuntamento in Studio.')}`}
            target="_blank"
            rel="noopener noreferrer"
            id="btn-hero-wa"
            className="py-2.5 px-3 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-1.5 shadow-md hover:bg-emerald-400 transition-transform active:scale-95"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>WhatsApp Diretto</span>
          </a>
          <button
            onClick={() => onNavigate('contatti')}
            id="btn-hero-book"
            className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-colors cursor-pointer"
          >
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Prenota Incontro</span>
          </button>
        </div>
      </div>

      {/* Core Values & Pillars */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
            I Nostri Pilastri
          </h3>
          <span className="text-[10px] text-slate-400">Garanzia di qualità e riservatezza</span>
        </div>

        <div className="grid grid-cols-1 gap-3">
          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <FileCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-100">Preventivi Scritti e Dettagliati</h4>
                <p className="text-[11px] text-slate-400">Massima trasparenza economica prima dell'incarico</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              Forniamo sempre un preventivo scritto e chiaro sui compensi, sulle spese vive e sulle probabilità di successo del tuo caso.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-100">Patrocinio in Cassazione</h4>
                <p className="text-[11px] text-slate-400">Competenza abilitata dinanzi alle Giurisdizioni Superiori</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              L'Avv. Corallini Garampi è iscritto all'Albo dei Cassazionisti e vanta master specialistici in tributario, IP, diritto societario e bancario.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800/80 space-y-2 hover:border-slate-700 transition-colors">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-extrabold text-sm text-slate-100">Specializzazione DPO & Privacy</h4>
                <p className="text-[11px] text-slate-400">Certificazione internazionale CIPP/E (IAPP)</p>
              </div>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed pt-1">
              Servizio di DPO esterno e adeguamento GDPR per aziende, e-commerce, software house e fornitori IT.
            </p>
          </div>
        </div>
      </div>

      {/* Practice Areas Preview Grid */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
            Aree di Competenza
          </h3>
          <button
            onClick={() => onNavigate('servizi')}
            className="text-xs text-emerald-400 hover:underline flex items-center gap-1 font-bold cursor-pointer"
          >
            Vedi tutte →
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {PRACTICE_AREAS.map((area) => (
            <button
              key={area.id}
              onClick={() => onNavigate('servizi')}
              id={`btn-home-area-${area.id}`}
              className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/40 text-left transition-all flex flex-col justify-between group cursor-pointer"
            >
              <div className="space-y-2">
                <div className="p-2 rounded-xl bg-slate-800 border border-slate-700/60 w-fit group-hover:bg-emerald-500/10 group-hover:border-emerald-500/30 transition-colors">
                  {getAreaIcon(area.id)}
                </div>
                <h4 className="font-bold text-xs text-slate-100 line-clamp-1">{area.title}</h4>
                <p className="text-[10px] text-slate-400 line-clamp-2 leading-snug">{area.shortDesc}</p>
              </div>
              <div className="pt-2 text-[10px] text-emerald-400 font-extrabold flex items-center justify-between">
                <span>Scopri</span>
                <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Direct Booking Form Widget */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400 tracking-wider">
            <Calendar className="w-3.5 h-3.5" />
            <span>Prenotazione Rapida via WhatsApp</span>
          </div>
          <h3 className="text-base font-extrabold text-slate-100">
            Richiedi un Appuntamento in Studio o Online
          </h3>
          <p className="text-xs text-slate-400">
            Compila il modulo per generare un messaggio WhatsApp diretto e concordare data e orario con la segreteria.
          </p>
        </div>

        <form onSubmit={handleWhatsAppBooking} className="space-y-3 text-xs">
          <div>
            <label className="block text-[11px] font-bold text-slate-300 mb-1">Nome e Cognome *</label>
            <input
              type="text"
              required
              value={bkName}
              onChange={(e) => setBkName(e.target.value)}
              placeholder="Es. Mario Rossi"
              className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Telefono</label>
              <input
                type="tel"
                value={bkPhone}
                onChange={(e) => setBkPhone(e.target.value)}
                placeholder="+39 333 1234567"
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Materia</label>
              <select
                value={bkArea}
                onChange={(e) => setBkArea(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                <option value="Diritto Civile">Diritto Civile</option>
                <option value="Diritto Commerciale">Diritto Commerciale</option>
                <option value="Diritto Tributario">Diritto Tributario</option>
                <option value="Diritto Bancario">Diritto Bancario</option>
                <option value="Privacy / GDPR">Privacy & GDPR</option>
                <option value="Altro">Altro / Non specificato</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="col-span-3 sm:col-span-1">
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Sede</label>
              <select
                value={bkLocation}
                onChange={(e: any) => setBkLocation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              >
                <option value="Genova">Genova (Via XX Settembre)</option>
                <option value="Milano">Milano (Via Dell'Orso)</option>
                <option value="Online (Videoconsulenza)">Online (Videoconsulenza)</option>
              </select>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Data *</label>
              <input
                type="date"
                required
                value={bkDate}
                onChange={(e) => setBkDate(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
            <div className="col-span-1">
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Ora *</label>
              <input
                type="time"
                required
                value={bkTime}
                onChange={(e) => setBkTime(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500 transition-colors"
              />
            </div>
          </div>

          <button
            type="submit"
            id="btn-home-submit-booking"
            className="w-full py-3.5 rounded-2xl font-bold text-xs bg-emerald-500 text-slate-950 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 hover:bg-emerald-400 transition-all active:scale-95 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Invia Prenotazione via WhatsApp</span>
          </button>
        </form>
      </div>

      {/* AI Assistant Quick Callout */}
      <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-slate-900 border border-emerald-500/30 flex items-center justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-emerald-400">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Assistente Digitale AI</span>
          </div>
          <h4 className="font-extrabold text-xs text-slate-100 truncate">Hai un dubbio legale o contrattuale?</h4>
          <p className="text-[11px] text-slate-400 line-clamp-1">Ottieni un inquadramento orientativo immediato H24.</p>
        </div>
        <button
          onClick={() => onNavigate('assistente-ai')}
          id="btn-home-open-ai"
          className="px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 text-xs font-bold shrink-0 hover:bg-emerald-400 transition-transform cursor-pointer"
        >
          Prova Ora →
        </button>
      </div>

      {/* Official Contacts Preview */}
      <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-xs">
        <h3 className="font-extrabold text-sm text-slate-100 flex items-center gap-2">
          <MapPin className="w-4 h-4 text-emerald-400" />
          <span>Sedi & Contatti Ufficiali</span>
        </h3>

        <div className="space-y-2 text-slate-300">
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Sede Principale • Genova</span>
            <p className="font-semibold text-slate-100">{OFFICES[0].address}, {OFFICES[0].postalCode} Genova (GE)</p>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{OFFICES[0].hours}</span>
            </p>
          </div>

          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">Sede Secondaria • Milano</span>
            <p className="font-semibold text-slate-100">{OFFICES[1].address}, {OFFICES[1].postalCode} Milano (MI)</p>
            <p className="text-[11px] text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-emerald-400" />
              <span>{OFFICES[1].hours}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <a
            href={`tel:${FIRM_INFO.primaryPhone.replace(/\s+/g, '')}`}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-center font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400" />
            <span>{FIRM_INFO.primaryPhone}</span>
          </a>
          <button
            onClick={() => onNavigate('contatti')}
            className="flex-1 py-2.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 text-center font-bold text-xs border border-emerald-500/30 cursor-pointer"
          >
            Vedi Tutti i Recapiti
          </button>
        </div>
      </div>
    </div>
  );
};
