import React, { useState } from 'react';
import {
  Bot,
  Send,
  Loader2,
  AlertTriangle,
  HelpCircle,
  MessageSquare,
  Sparkles,
  ChevronDown,
  ChevronUp,
  RotateCcw
} from 'lucide-react';
import { ChatMessage } from '../types';
import { FAQS, FIRM_INFO } from '../data/lawFirmData';

export const AiAssistantView: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'assistant',
      text: 'Buongiorno! Sono l’Assistente Digitale orientativo dello Studio Legale Corallini Garampi. Posso fornirti un primo inquadramento informativo sulle materie del diritto civile, commerciale, tributario, bancario o privacy GDPR.\n\nCome posso esserti utile oggi?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('Diritto Civile Generale');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const starterPrompts = [
    'Quali sono i costi e come funziona il preventivo scritto?',
    'Come funziona la procedura di recupero crediti commerciale?',
    'Quando è obbligatoria la nomina del DPO esterno per le aziende?',
    'Cosa verificare prima di firmare un contratto d’impresa?',
    'Come contestare un’illegittima segnalazione alla Centrale Rischi?',
  ];

  const handleSendMessage = async (customText?: string) => {
    const messageToSend = customText || inputMessage;
    if (!messageToSend.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: messageToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputMessage('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/legal-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: messageToSend,
          category: selectedCategory,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Errore nella comunicazione con il server');
      }

      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || 'Nessuna risposta generata dal sistema.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      const errorMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: `Si è verificato un inconveniente: ${err.message || 'Impossibile connettersi'}. Ti consigliamo di contattare direttamente lo Studio via WhatsApp al ${FIRM_INFO.primaryPhone}.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isError: true,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        sender: 'assistant',
        text: 'Conversazione riavviata. Come posso aiutarti con il tuo quesito di natura legale?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="space-y-6 pb-2">
      {/* Title Header */}
      <div className="p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-black uppercase text-emerald-400 tracking-widest block">
            Assistente Legale AI & FAQ
          </span>
          <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[9px] font-extrabold">
            Attivo H24
          </span>
        </div>
        <h2 className="text-xl font-extrabold text-slate-100 font-['Playfair_Display',serif]">
          Orientamento Giuridico Preliminare
        </h2>
        <p className="text-xs text-slate-300 leading-relaxed font-normal">
          Poni le tue domande generali per ricevere un primo inquadramento. Le risposte sono basate sui principi generali del diritto italiano.
        </p>
      </div>

      {/* Mandatory Disclaimer Banner */}
      <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-200/90">
        <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
        <p className="text-[11px] leading-relaxed">
          <strong>Avvertenza Legale:</strong> Questo assistente AI fornisce solo informazioni generiche e orientative. Le risposte non costituiscono parere legale o consulenza professionale vincolante. Per un parere formale è necessario l’esame dei documenti in studio.
        </p>
      </div>

      {/* AI Chat Box Container */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col h-[480px] shadow-2xl">
        {/* Chat Header */}
        <div className="p-3.5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-xs text-slate-100">Assistente Corallini Garampi</h3>
              <p className="text-[10px] text-slate-400">Gemini 3.6 Flash • Risposte in tempo reale</p>
            </div>
          </div>

          <button
            onClick={handleResetChat}
            className="p-1.5 rounded-lg bg-slate-900 text-slate-400 hover:text-slate-200 transition-colors"
            title="Riavvia Chat"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Messages List */}
        <div className="flex-1 p-3.5 overflow-y-auto space-y-3.5 bg-slate-950/50 text-xs">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div
                className={`max-w-[85%] p-3 rounded-2xl space-y-1 ${
                  msg.sender === 'user'
                    ? 'bg-emerald-500 text-slate-950 font-medium rounded-br-none'
                    : msg.isError
                    ? 'bg-red-500/20 border border-red-500/30 text-red-200 rounded-bl-none'
                    : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-bl-none shadow-sm'
                }`}
              >
                <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                <span
                  className={`text-[9px] block text-right font-mono ${
                    msg.sender === 'user' ? 'text-slate-900/70' : 'text-slate-500'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-slate-400 text-xs p-2">
              <Loader2 className="w-4 h-4 animate-spin text-emerald-400" />
              <span>Analisi in corso...</span>
            </div>
          )}
        </div>

        {/* Starter Prompt Chips */}
        <div className="p-2 bg-slate-950/80 border-t border-slate-800/80 overflow-x-auto flex gap-1.5 scrollbar-none">
          {starterPrompts.map((prompt, i) => (
            <button
              key={i}
              onClick={() => handleSendMessage(prompt)}
              disabled={isLoading}
              className="px-2.5 py-1 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[10px] text-slate-300 font-medium whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-slate-950 border-t border-slate-800">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Scrivi il tuo quesito (es. controversia civile, privacy, contratto)..."
              disabled={isLoading}
              className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="p-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition-all disabled:opacity-40 cursor-pointer"
              title="Invia"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Direct Human Consult CTA */}
      <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3 text-xs">
        <div>
          <h4 className="font-extrabold text-slate-100">Desideri un parere legale formale firmato?</h4>
          <p className="text-[11px] text-slate-400">Invia i tuoi documenti all'Avvocato via WhatsApp o email.</p>
        </div>
        <a
          href={`https://wa.me/${FIRM_INFO.whatsAppPhone}?text=${encodeURIComponent('Salve, vorrei sottoporvi i documenti del mio caso per un preventivo formale.')}`}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-2 rounded-xl bg-emerald-500 text-slate-950 font-bold shrink-0 hover:bg-emerald-400 transition-colors flex items-center gap-1"
        >
          <MessageSquare className="w-3.5 h-3.5 fill-current" />
          <span>Contatta</span>
        </a>
      </div>

      {/* Frequently Asked Questions (FAQ) */}
      <div className="space-y-3 pt-2">
        <div className="flex items-center gap-2 px-1">
          <HelpCircle className="w-4 h-4 text-emerald-400" />
          <h3 className="text-xs font-black uppercase text-emerald-400 tracking-wider">
            Domande Frequenti (FAQ)
          </h3>
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, idx) => {
            const isOpen = expandedFaq === idx;
            return (
              <div
                key={idx}
                className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2 transition-all cursor-pointer"
                onClick={() => setExpandedFaq(isOpen ? null : idx)}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-extrabold text-xs text-slate-100 leading-snug">
                    {faq.question}
                  </h4>
                  <button className="text-slate-400 shrink-0">
                    {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {isOpen && (
                  <p className="text-xs text-slate-300 leading-relaxed pt-1 border-t border-slate-800/80 animate-in fade-in duration-150">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
