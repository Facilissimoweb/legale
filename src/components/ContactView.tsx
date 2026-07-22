import React, { useState } from 'react';
import {
  PhoneCall,
  MessageSquare,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Calendar,
  Building,
  ShieldCheck,
  ExternalLink
} from 'lucide-react';
import { FIRM_INFO, OFFICES, PRACTICE_AREAS } from '../data/lawFirmData';
import { BookingFormData } from '../types';

export const ContactView: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    name: '',
    phone: '',
    email: '',
    practiceArea: 'Diritto Civile',
    location: 'Genova',
    date: '',
    time: '',
    notes: '',
  });

  const [selectedMapOffice, setSelectedMapOffice] = useState<'Genova' | 'Milano'>('Genova');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitForm = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppInstant = () => {
    const text = `Buongiorno Studio Legale Corallini Garampi,
Vorrei richiedere un appuntamento / informazioni:
• Nome: ${formData.name || 'Non specificato'}
• Telefono: ${formData.phone || 'Non specificato'}
• Email: ${formData.email || 'Non specificata'}
• Materia: ${formData.practiceArea}
• Sede: ${formData.location}
• Data/Ora preferite: ${formData.date || 'Da concordare'} ${formData.time || ''}
• Note: ${formData.notes || 'Nessuna nota fornita'}`;

    const url = `https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const activeOffice = OFFICES.find((o) => o.city === selectedMapOffice) || OFFICES[0];

  return (
    <div className="space-y-6 pb-2">
      {/* Title Header */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
        <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest block">
          Contatti & Prenotazioni
        </span>
        <h2 className="text-xl font-extrabold text-slate-100 font-['Playfair_Display',serif]">
          Prenota un Appuntamento in Studio a Genova, Milano o Online
        </h2>
        <p className="text-xs text-slate-300 leading-relaxed font-normal">
          Contattaci per sottoporci il tuo caso. Rispondiamo tempestivamente fornendo indicazioni trasparenti su modalità e costi della consulenza.
        </p>
      </div>

      {/* Quick Contact Buttons Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent('Salve Studio Legale Corallini Garampi, desidero un appuntamento.')}`}
          target="_blank"
          rel="noopener noreferrer"
          id="btn-contact-wa"
          className="p-3.5 rounded-2xl bg-emerald-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 hover:bg-emerald-400 transition-transform active:scale-95"
        >
          <MessageSquare className="w-4 h-4 fill-current shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href={`tel:${FIRM_INFO.primaryPhone.replace(/\s+/g, '')}`}
          id="btn-contact-phone"
          className="p-3.5 rounded-2xl bg-slate-800 text-slate-100 border border-slate-700 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-700 transition-colors"
        >
          <PhoneCall className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{FIRM_INFO.primaryPhone}</span>
        </a>
      </div>

      {/* Booking Form */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4 text-emerald-400" />
          <h3 className="font-extrabold text-sm text-slate-100">
            Modulo di Richiesta Incontro e Preventivo
          </h3>
        </div>

        {submitted ? (
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-center space-y-2 animate-in fade-in duration-300">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h4 className="font-extrabold text-sm text-slate-100">Richiesta Ricevuta con Successo</h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              Grazie {formData.name || 'Gentile Cliente'}. La segreteria dello Studio Legale Corallini Garampi ricontatterà i tuoi recapiti entro 24 ore lavorative.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-200 text-xs font-bold border border-slate-700 cursor-pointer"
              >
                Invia Un'Altra Richiesta
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitForm} className="space-y-3.5 text-xs">
            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Nome e Cognome *</label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Mario Rossi"
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Telefono *</label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+39 333 1234567"
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="mario.rossi@email.it"
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Materia Oggetto del Caso</label>
                <select
                  value={formData.practiceArea}
                  onChange={(e) => setFormData({ ...formData, practiceArea: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                >
                  {PRACTICE_AREAS.map((a) => (
                    <option key={a.id} value={a.title}>{a.title}</option>
                  ))}
                  <option value="Altro">Altra Materia</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Sede Desiderata</label>
                <select
                  value={formData.location}
                  onChange={(e: any) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-3 py-2.5 text-slate-100 focus:outline-none focus:border-emerald-500"
                >
                  <option value="Genova">Genova (Via XX Settembre 42)</option>
                  <option value="Milano">Milano (Via Dell'Orso 8)</option>
                  <option value="Online (Videoconsulenza)">Videoconsulenza Online</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Data Preferita</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">Orario Preferito</label>
                <input
                  type="time"
                  value={formData.time}
                  onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700/80 rounded-xl px-2.5 py-2 text-slate-100 focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 mb-1">Breve Descrizione della Pratica</label>
              <textarea
                rows={3}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="Inserisci brevi dettagli sul problema o sui documenti ricevuti..."
                className="w-full bg-slate-950 border border-slate-700/80 rounded-xl p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
              />
            </div>

            <div className="pt-1 space-y-2">
              <button
                type="submit"
                id="btn-contact-submit"
                className="w-full py-3 rounded-2xl font-bold text-xs bg-emerald-500 hover:bg-emerald-400 text-slate-950 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/10 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Invia Richiesta di Incontro</span>
              </button>

              <button
                type="button"
                onClick={handleWhatsAppInstant}
                id="btn-contact-wa-form"
                className="w-full py-2.5 rounded-2xl font-bold text-xs bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Invia Direttamente su WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Office Map & Location Selector */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-emerald-400" />
            <h3 className="font-extrabold text-sm text-slate-100">Indicazioni e Sedi</h3>
          </div>

          <div className="flex items-center p-1 bg-slate-950 rounded-xl border border-slate-800">
            <button
              onClick={() => setSelectedMapOffice('Genova')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                selectedMapOffice === 'Genova' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Genova
            </button>
            <button
              onClick={() => setSelectedMapOffice('Milano')}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold transition-colors cursor-pointer ${
                selectedMapOffice === 'Milano' ? 'bg-emerald-500 text-slate-950' : 'text-slate-400'
              }`}
            >
              Milano
            </button>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2 text-xs">
          <div className="flex items-start justify-between">
            <div>
              <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-wider block">
                Sede di {activeOffice.city}
              </span>
              <h4 className="font-extrabold text-slate-100">{activeOffice.address}, {activeOffice.postalCode} {activeOffice.city}</h4>
            </div>
            <a
              href={`https://maps.google.com/?q=${encodeURIComponent(`${activeOffice.address}, ${activeOffice.city}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-slate-800 text-emerald-400 hover:bg-slate-700 transition-colors shrink-0"
              title="Apri in Google Maps"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="space-y-1 text-slate-400 text-[11px] pt-1 border-t border-slate-900">
            <p className="flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>{activeOffice.hours}</span>
            </p>
            <p className="flex items-center gap-1.5 text-slate-300">
              <Mail className="w-3.5 h-3.5 text-emerald-400" />
              <span>Email: {activeOffice.email}</span>
            </p>
          </div>
        </div>

        <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1 text-[11px] text-slate-400">
          <div className="flex items-center justify-between">
            <span>PEC: <strong className="text-slate-200">{FIRM_INFO.pec}</strong></span>
          </div>
          <div className="flex items-center justify-between">
            <span>P.IVA: <strong className="text-slate-200">{FIRM_INFO.pIva}</strong></span>
          </div>
        </div>
      </div>
    </div>
  );
};
