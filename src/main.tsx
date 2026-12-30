import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/geist/600.css';
import '@fontsource/jetbrains-mono/600.css';
import './styles/tokens.scss';
import './styles/base.scss';
import { App } from './App';

const root = document.getElementById('root');
if (!root) throw new Error('Missing #root');

// The page came with its whole text in the HTML, for readers that run no scripts; from here on the app draws it.
root.replaceChildren();
document.documentElement.classList.remove('is-starting');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
