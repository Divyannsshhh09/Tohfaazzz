import { createContext, useContext } from 'react';

// Lightweight stub to safely remove translations while avoiding runtime errors.
// Components can import useLanguage, but it returns identity translator and no-op setter.

export type Lang = 'en';

export interface LanguageContextType {
  language: Lang;
  setLanguage: (lang: Lang) => void;
  t: (key: string) => string;
}

const defaultValue: LanguageContextType = {
  language: 'en',
  setLanguage: () => {},
  t: (key: string) => key,
};

const LanguageContext = createContext<LanguageContextType>(defaultValue);

export const useLanguage = () => {
  // Return default immediately; no provider required
  return useContext(LanguageContext);
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // No state; just render children
  return children as any;
};
