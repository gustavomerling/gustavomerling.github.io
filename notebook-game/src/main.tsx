import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/tokens.css';
import './styles/base.css';
import './brands/brands.css';
import './styles/oblivionOs.css';
import './shell/shell.css';
import './os/shell.css';
import './os/apps/apps.css';
import './mobile/shell.css';
import './mobile/apps/apps.css';
import './photos/photos.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
