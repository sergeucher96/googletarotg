import { ui, type UiKey } from './ui';
import { type Language, SUPPORTED } from './lang';
import { useLanguage } from './LanguageProvider';

function substitute(text: string, params?: Record<string, string | number>): string {
  if (!params) return text;
  return Object.entries(params).reduce((acc, [key, value]) => {
    return acc.replace(new RegExp(`\\{${key}\\}`, 'g'), String(value));
  }, text);
}

export function t(key: UiKey, language: Language, params?: Record<string, string | number>): string {
  const dictionary = ui[language];
  const translated = dictionary[key] ?? dictionary[key as keyof typeof ui.ru] ?? key;
  return substitute(translated, params);
}

export { useLanguage, SUPPORTED };
export type { Language, UiKey };
export function useT() {
  return { t };
}