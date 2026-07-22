import { PracticeArea, FeePackage, Publication, OfficeLocation, FAQItem } from '../types';

export const FIRM_INFO = {
  name: 'Studio Legale Corallini Garampi',
  founder: 'Avv. Francesco Corallini Garampi',
  title: 'Avvocato Cassazionista - Data Protection Officer (DPO)',
  foundedYear: '2013',
  primaryPhone: '+39 010 589214',
  secondaryPhone: '+39 071 2415178',
  whatsAppPhone: '39010589214', // normalized number for wa.me URL
  email: 'fcg@fcglex.it',
  pec: 'francesco.corallinigarampi@ordavvanc.it',
  pIva: 'IT02598370420',
};

export const OFFICES: OfficeLocation[] = [
  {
    city: 'Genova',
    address: 'Via XX Settembre 42',
    postalCode: '16121',
    phone: '+39 010 589214',
    email: 'fcg@fcglex.it',
    hours: 'Lun - Ven: 09:00 - 13:00 / 14:30 - 19:00',
    isPrimary: true,
  },
  {
    city: 'Milano',
    address: "Via Dell'Orso 8",
    postalCode: '20121',
    phone: '+39 02 873912',
    email: 'fcg@fcglex.it',
    hours: 'Su appuntamento',
    isPrimary: false,
  },
];

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'civile',
    title: 'Diritto Civile',
    iconName: 'Users',
    shortDesc: 'Assistenza completa in diritto di famiglia, successioni, proprietà, condominio, contratti e lavoro.',
    fullDesc: 'Lo Studio fornisce assistenza giudiziale e stragiudiziale in tutte le principali branche del diritto civile, garantendo soluzioni tempestive ed efficaci orientate alla tutela dei diritti del cliente e alla prevenzione delle controversie.',
    subCategories: [
      'Diritto di Famiglia e Separazioni',
      'Successioni ed Eredità',
      'Diritti Reali e Proprietà',
      'Condominio e Locazioni',
      'Responsabilità Civile e Risarcimento Danni',
      'Obbligazioni e Contrattualistica',
      'Diritto del Lavoro',
    ],
    startingFee: 'da € 150 (Prima consulenza)',
  },
  {
    id: 'commerciale',
    title: 'Diritto Commerciale & Societario',
    iconName: 'Briefcase',
    shortDesc: 'Consulenza per imprese, contratti nazionali/internazionali, marchi, brevetti e recupero crediti.',
    fullDesc: 'Supporto strategico e continuativo per imprese e professionisti: costituzione societaria, redazione contratti d’impresa, tutela della proprietà industriale e recupero crediti giudiziale ed esecutivo.',
    subCategories: [
      'Diritto Societario e Governance',
      'Diritto Industriale, Marchi e Brevetti',
      'Contrattualistica Interna e Internazionale',
      'Contenzioso Commerciale',
      'Recupero Crediti e Esecuzioni',
      'Contratti di Rete d’Impresa',
    ],
    startingFee: 'da € 250 (Analisi contrattuale)',
  },
  {
    id: 'tributario',
    title: 'Diritto Tributario',
    iconName: 'Receipt',
    shortDesc: 'Pianificazione fiscale, difesa di fronte ad accertamenti e contenzioso tributario.',
    fullDesc: 'Consulenza fiscale e assistenza nel contenzioso dinanzi alle Corti di Giustizia Tributaria per imposte dirette, indirette, IVA, dogane, accise e contenzioso con l’Agenzia delle Entrate / Riscossione.',
    subCategories: [
      'Consulenza e Pianificazione Fiscale',
      'Verifiche e Accertamenti Fiscali (Imposte, IVA, Dogana)',
      'Ricorsi e Contenzioso Tributario',
      'Agevolazioni e Crediti d’Imposta (R&S, ecc.)',
      'Rateizzazioni e Cartelle Esattoriali',
    ],
    startingFee: 'da € 200 (Esame cartella/avviso)',
  },
  {
    id: 'bancario',
    title: 'Diritto Bancario & Finanziario',
    iconName: 'Building2',
    shortDesc: 'Analisi di contratti bancari, verifica anatocismo, usura, interessi ultralegali e trasparenza.',
    fullDesc: 'Rielaborazione periziale e contenzioso contro istituti di credito per il recupero di somme illegittimamente addebitate a titolo di anatocismo, usura bancaria, commissioni non dovute o illegittima segnalazione in Centrale Rischi.',
    subCategories: [
      'Analisi Contratti di Conto Corrente e Mutuo',
      'Verifica Anatocismo e Usura Bancaria',
      'Contestazione Segnalazioni Centrale Rischi (CR)',
      'Trasparenza e Interessi Ultralegali',
      'Rinegoziazione Debiti e Piani di Rientro',
    ],
    startingFee: 'da € 300 (Pre-analisi periziale)',
  },
  {
    id: 'privacy',
    title: 'Protezione Dati & Privacy (GDPR / DPO)',
    iconName: 'ShieldCheck',
    shortDesc: 'Consulenza GDPR, nomina DPO esterno, adempimenti per e-commerce, siti web e dati dipendenti.',
    fullDesc: 'L’Avv. Corallini Garampi è certificato CIPP/E (IAPP) e ricopre la funzione di DPO per importanti realtà IT ed e-commerce. Mappatura processi, Registro Trattamenti, nomina DPO, privacy policy e audit di conformità.',
    subCategories: [
      'Assunzione Incarico DPO Esterno (Reg. UE 2016/679)',
      'Adeguamento GDPR per Siti Web ed E-commerce',
      'Mappatura Trattamenti e DPIA (Valutazione d’Impatto)',
      'Gestione Data Breach e Rapporti col Garante Privacy',
      'Formazione Personale e Disciplinari Privacy',
    ],
    startingFee: 'da € 350 (Audit Privacy iniziale)',
  },
  {
    id: 'noprofit',
    title: 'Enti No Profit & Terzo Settore',
    iconName: 'HeartHandshake',
    shortDesc: 'Assistenza ad associazioni, fondazioni ed enti del Terzo Settore (RUNTS).',
    fullDesc: 'Consulenza giuridica e fiscale specializzata per la costituzione, redazione statuti, adeguamento alla Riforma del Terzo Settore (RUNTS) e gestione degli adempimenti burocratici per enti non profit.',
    subCategories: [
      'Costituzione e Iscrizione al RUNTS',
      'Redazione Statuti e Regolamenti Interni',
      'Consulenza Regime Tributario Agevolato',
      'Gestione Organi Sociali e Verbali',
    ],
    startingFee: 'da € 180 (Inquadramento statutario)',
  },
];

export const FEE_PACKAGES: FeePackage[] = [
  {
    id: 'consulenza-singola',
    name: 'Prima Consulenza In Studio o Online',
    category: 'Orientamento Iniziale',
    price: '€ 150,00',
    badge: 'Più Richiesto',
    description: 'Incontro individuale di 45-60 minuti per esaminare la documentazione del caso, valutare le probabilità di successo ed elaborare una strategia.',
    included: [
      'Esame preventivo di contratti/atti ricevuti',
      'Colloquio in studio (Genova/Milano) o Videoconsulenza',
      'Rilascio di parere verbale orientativo',
      'Preventivo scritto dettagliato e senza impegno',
    ],
  },
  {
    id: 'parere-pro-veritate',
    name: 'Parere Legale Scritto Circostanziato',
    category: 'Parere Tecnico',
    price: '€ 350,00',
    description: 'Analisi approfondita della fattispecie con parere pro-veritate scritto corredato da riferimenti giurisprudenziali e normativi aggiornati.',
    included: [
      'Esame documentale completo',
      'Relazione scritta firmata dall’Avvocato',
      'Indicazione delle azioni giudiziali o stragiudiziali consigliate',
      'Valutazione analitica dei rischi e dei costi stimati',
    ],
  },
  {
    id: 'assistenza-aziendale',
    name: 'Consulenza Continuativa d’Impresa (Flat Rate)',
    category: 'Aziende & PM2',
    price: 'da € 250 / mese',
    badge: 'Soluzione Imprese',
    description: 'Convenzione mensile o annuale personalizzata per garantire supporto legale stragiudiziale costante, contrattualistica on-demand e prevedibilità totale dei costi.',
    included: [
      'Redazione e revisione contratti commerciali',
      'Assistenza telefonica ed email prioritaria',
      'Helpdesk privacy e consulenza legale di base',
      'Sconto dedicato per eventuale contenzioso giudiziale',
    ],
  },
  {
    id: 'dpo-privacy-as-a-service',
    name: 'Incarico DPO Esterno & Privacy Governance',
    category: 'GDPR / DPO',
    price: 'Personalizzato',
    description: 'Assunzione della funzione ufficiale di DPO (Responsabile Protezione Dati) certificato CIPP/E per aziende, IT provider ed e-commerce.',
    included: [
      'Notifica formale e registrazione Garante Privacy',
      'Registro delle attività di trattamento aggiornato',
      'Gestione emergenze e procedure di Data Breach',
      'Audit periodico ed esaustivo sulle misure di sicurezza',
    ],
  },
];

export const QUALIFICATIONS = [
  'Avvocato Cassazionista iscritto all’Albo dell’Ordine degli Avvocati di Ancona',
  'Certificato CIPP/E (Certified Information Privacy Professional/Europe) - IAPP / ISO 17024:2012',
  'Master of Laws (LL.M.) in Intellectual Property, Competition Law & Innovation - Università LUISS Guido Carli (2022)',
  'Master of Laws (LL.M.) in Corporate Tax Law - Università Commerciale L. Bocconi (2013)',
  'Responsabile Protezione Dati RPD/DPO UNI 11697 - Asmeform (2019)',
  'Master Executive in Diritto Fallimentare - S.I.D.A. Group (2012)',
  'Master Executive in Diritto dello Spettacolo - Altalex (2012)',
  'Mediatore Civile e Commerciale accreditato - Altalex (2010)',
  'Laurea in Giurisprudenza - Università degli Studi di Macerata (2007)',
];

export const PUBLICATIONS: Publication[] = [
  {
    title: 'Il potere di mercato dei "gatekeeper": differenze rispetto alla posizione dominante nel Digital Market Act',
    publisher: 'ANDIP - Associazione Nazionale per la Difesa della Privacy',
    year: '2022',
    category: 'Digital & Privacy',
  },
  {
    title: 'Gli accertamenti fiscali per il bonus R&S: una breve analisi',
    publisher: 'Il Sole 24 Ore - Modulo 24 Accertamento',
    year: '2021',
    category: 'Diritto Tributario',
  },
  {
    title: 'Danno per illegittima segnalazione alla Centrale Rischi (Nota a C. App. Milano 1228/20)',
    publisher: 'Il Sole 24 Ore - Guida al Diritto',
    year: '2020',
    category: 'Diritto Bancario',
  },
  {
    title: 'Crediti erariali: si prescrivono in 5 anni',
    publisher: 'Altalex',
    year: '2014',
    category: 'Diritto Tributario',
  },
  {
    title: 'Rinuncia all’eredità del chiamato possessore e inventario: alcune riflessioni sull’art. 485 cod. civ.',
    publisher: 'Academia.edu',
    year: '2014',
    category: 'Successioni',
  },
  {
    title: 'Imposte dirette: accertamento valido anche in assenza di contraddittorio',
    publisher: 'Altalex',
    year: '2013',
    category: 'Diritto Tributario',
  },
  {
    title: 'Associazione in partecipazione (Voce Enciclopedica)',
    publisher: 'Altalexpedia',
    year: '2013',
    category: 'Diritto Commerciale',
  },
];

export const FAQS: FAQItem[] = [
  {
    question: 'È possibile ottenere un preventivo preventivo scritto e dettagliato prima dell’incarico?',
    answer: 'Sì, è un principio cardine dello Studio. Prima di avviare qualsiasi attività o accettare un mandato, viene sempre consegnato al cliente un preventivo scritto, trasparente e privo di costi nascosti, con l’indicazione dettagliata degli onorari, delle spese vive e delle fasi prevedibili.',
    category: 'Tariffe e Costi',
  },
  {
    question: 'Offrite anche consulenze e appuntamenti online in videoconferenza?',
    answer: 'Certamente. Lo Studio garantisce la possibilità di effettuare prima consulenza e aggiornamenti periodici tramite videoconsulenza protetta (Teams, Google Meet o Zoom), consentendo ai clienti fuori regione di interagire comodamente da remoto.',
    category: 'Modalità di Servizio',
  },
  {
    question: 'Come posso prenotare un appuntamento presso le sedi di Genova o Milano?',
    answer: 'Puoi prenotare direttamente tramite questa Web App compilando il form nella sezione "Contatti", inviando un messaggio WhatsApp istantaneo al +39 010 589214 oppure scrivendo un’email a fcg@fcglex.it. La segreteria ricontatta il cliente entro 24 ore lavorative.',
    category: 'Prenotazioni',
  },
  {
    question: 'Lo Studio segue pratiche di recupero crediti anche per aziende estero-su-Italia o internazionali?',
    answer: 'Sì, grazie alle competenze acquisite in contrattualistica internazionale e diritto commerciale, assistiamo imprese italiane ed estere nella gestione dei crediti insoluti e nell’esecuzione giudiziale transfrontaliera.',
    category: 'Diritto Commerciale',
  },
  {
    question: 'Cosa occorre portare al primo colloquio informativo?',
    answer: 'È fondamentale portare un documento di riconoscimento valido, il codice fiscale e tutta la documentazione relativa alla pratica (contratti, corrispondenza, raccomandate, atti giudiziari o avvisi di accertamento ricevuti).',
    category: 'Informazioni Utili',
  },
];
