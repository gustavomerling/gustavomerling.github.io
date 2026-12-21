import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/base.css';
import './styles/hud.css';
import './brands/brands.css';
import './styles/oblivionOs.css';
import './os/os.css';
import './mobile/mobile.css';
import './styles/legacyShell.css';
import './photos/photos.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
