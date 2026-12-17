export type Language = 'ru' | 'en' | 'es';

const STORAGE_KEY = 'tarot-language';

const SUPPORTED: readonly Language[] = ['ru', 'en', 'es'];

function isLanguage(value: unknown): value is Language {
  return typeof value === 'string' && (SUPPORTED as readonly string[]).includes(value);
}

function readInitial(): Language {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isLanguage(stored)) return stored;
  } catch {
    // Ignore storage access failures
  }
  return 'en';
}

let current: Language = readInitial();
const listeners = new Set<(language: Language) => void>();

export function getLanguage(): Language {
  return current;
}

export function setLanguage(language: Language): void {
  if (current === language) return;
  current = language;
  try {
    localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Ignore storage write failures
  }
  listeners.forEach((listener) => listener(language));
}

export function subscribeLanguage(listener: (language: Language) => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export { SUPPORTED };