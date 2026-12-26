import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import '@fontsource/marcellus/latin-400.css';
import '@fontsource-variable/hanken-grotesk/wght.css';
import './styles/index.css';
import App from './App.jsx';

const Router = import.meta.env.MODE === 'apercu' ? MemoryRouter : BrowserRouter;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
