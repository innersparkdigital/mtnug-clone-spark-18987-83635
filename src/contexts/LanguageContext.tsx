import React, { createContext, useContext, useEffect, ReactNode } from "react";

export type Language = "en" | "fr" | "sw" | "pt";

export interface LanguageOption {
  code: Language;
  name: string;
  nativeName: string;
  flag: string;
}

export const languages: LanguageOption[] = [
  { code: "en", name: "English", nativeName: "English", flag: "🇬🇧" },
  { code: "fr", name: "French", nativeName: "Français", flag: "🇫🇷" },
  { code: "sw", name: "Kiswahili", nativeName: "Kiswahili", flag: "🇰🇪" },
  { code: "pt", name: "Portuguese", nativeName: "Português", flag: "🇵🇹" },
];

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  translate: (text: string) => Promise<string>;
  translateBatch: (texts: string[]) => Promise<string[]>;
  isTranslating: boolean;
  currentLanguage: LanguageOption;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const CACHE_KEY = "innerspark_translations";
const LANGUAGE_KEY = "innerspark_language";

// Visitors change language with the Google Translate selector, which translates
// the whole page in the browser. This provider therefore always serves the
// original English text and never calls a paid translation service.
export function LanguageProvider({ children }: { children: ReactNode }) {
  const language: Language = "en";
  const currentLanguage = languages[0];

  useEffect(() => {
    // Clear what the retired built-in translator left in the browser.
    try {
      localStorage.removeItem(LANGUAGE_KEY);
      localStorage.removeItem(CACHE_KEY);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const setLanguage = (_lang: Language) => {};
  const translate = async (text: string): Promise<string> => text;
  const translateBatch = async (texts: string[]): Promise<string[]> => texts;
  const isTranslating = false;

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        translate,
        translateBatch,
        isTranslating,
        currentLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
