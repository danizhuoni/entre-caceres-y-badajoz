import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/sections.css';

const root = document.getElementById('root');
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// En la web publicada el HTML ya viene prerenderizado: React solo lo "hidrata". En desarrollo se pinta desde cero.
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
