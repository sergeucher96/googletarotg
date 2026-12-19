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
    let hadController = Boolean(navigator.serviceWorker.controller);
    const reloadKey = 'sw-reload-at';
    navigator.serviceWorker
      .register('/sw.js', { updateViaCache: 'none' })
      .then((registration) => {
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (!hadController) {
            hadController = true;
            return;
          }
          const now = Date.now();
          const last = Number(sessionStorage.getItem(reloadKey) || 0);
          if (now - last < 10000) return;
          sessionStorage.setItem(reloadKey, String(now));
          window.location.reload();
        });
        const checkUpdate = () => {
          registration.update().catch(() => {});
        };
        document.addEventListener('visibilitychange', () => {
          if (document.visibilityState === 'visible') checkUpdate();
        });
        window.addEventListener('focus', checkUpdate);
      })
      .catch(() => {});
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LanguageProvider>
      <App />
    </LanguageProvider>
  </StrictMode>,
);
