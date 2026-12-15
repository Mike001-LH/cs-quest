import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { ProgressProvider } from './store/progress';
import { ThemeProvider } from './store/theme';
import { LanguageProvider } from './store/language';
import { PlatformProvider } from './store/platform';
import './index.css';

// Register lightweight offline PWA service worker in production builds only
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  });
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <PlatformProvider>
      <LanguageProvider>
        <ThemeProvider>
          <ProgressProvider>
            <App />
          </ProgressProvider>
        </ThemeProvider>
      </LanguageProvider>
    </PlatformProvider>
  </React.StrictMode>
);
