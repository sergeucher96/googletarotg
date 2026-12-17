import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { validateCardDatabase } from './services/validateDeck.ts';
import { initTelegramWebApp } from './services/telegramService.ts';
import { LanguageProvider } from './i18n/LanguageProvider.tsx';
initTelegramWebApp();

if (import.meta.env.DEV) {
  const report = validateCardDatabase();
  if (!report.valid) {
    console.warn('Deck validation issues:', report.errors);
  }
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
