export type PageId = 'home' | 'servizi' | 'chi-siamo' | 'contatti' | 'assistente-ai';

export interface PracticeArea {
  id: string;
  title: string;
  iconName: string;
  shortDesc: string;
  fullDesc: string;
  subCategories: string[];
  startingFee?: string;
}

export interface FeePackage {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  included: string[];
  badge?: string;
}

export interface Publication {
  title: string;
  publisher: string;
  year: string;
  linkText?: string;
  category: string;
}

export interface OfficeLocation {
  city: string;
  address: string;
  postalCode: string;
  phone: string;
  email: string;
  hours: string;
  isPrimary?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export interface BookingFormData {
  name: string;
  phone: string;
  email: string;
  practiceArea: string;
  location: 'Genova' | 'Milano' | 'Online (Videoconsulenza)';
  date: string;
  time: string;
  notes: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isError?: boolean;
}
