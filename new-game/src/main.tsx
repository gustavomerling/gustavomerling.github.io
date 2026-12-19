import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './App.css';
import { GAME_NAME, getLang } from './i18n';

document.title = GAME_NAME;
document.documentElement.lang = getLang() === 'pt' ? 'pt-BR' : 'en';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
