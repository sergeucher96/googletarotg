import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { validateCardDatabase } from './services/validateDeck.ts';

if (import.meta.env.DEV) {
  const report = validateCardDatabase();
  if (!report.valid) {
    console.warn('Deck validation issues:', report.errors);
  }
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
