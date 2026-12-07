import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { siteConfig } from './site.config';

const rootEl = document.documentElement;
rootEl.style.setProperty('--brand-canvas', siteConfig.brand.colors.warmWhite);
rootEl.style.setProperty('--brand-forest', siteConfig.brand.colors.deepGreen);
rootEl.style.setProperty('--brand-sand', siteConfig.brand.colors.supportSand);
rootEl.style.setProperty('--brand-ink', siteConfig.brand.colors.darkText);
rootEl.style.setProperty('--brand-sage', siteConfig.brand.colors.lightGreen);
rootEl.style.setProperty('--brand-font-serif', siteConfig.brand.fonts.serif);
rootEl.style.setProperty('--brand-font-sans', siteConfig.brand.fonts.sans);

// Google Maps Platform quota / auth defense (Tier 1)
(window as unknown as { gm_authFailure?: () => void }).gm_authFailure = () => {
  window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
};
const origConsoleError = console.error;
console.error = (...args: unknown[]) => {
  origConsoleError.apply(console, args);
  const msg = args.map((arg) => String(arg)).join(' ');
  if (msg.includes('OverQuotaMapError') || msg.includes('QuotaExceededError')) {
    window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
  }
};

createRoot(document.getElementById('root')!).render(<App />);
