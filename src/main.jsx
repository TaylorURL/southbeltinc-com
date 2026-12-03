import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/index.css';

// Tells the entry guard in index.html the bundle arrived. It must run first:
// a throw after this is a broken bundle, which a reload cannot fix.
if (typeof window !== 'undefined' && typeof window.__southbeltEntryArrived === 'function') {
  window.__southbeltEntryArrived();
}

// Mount two frames later so the browser paints the shell first and the photo is credited with that paint.
// The timer covers background tabs, which never draw a frame.
let started = false;

function start() {
  if (started) return;
  started = true;
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </StrictMode>
  );
}

requestAnimationFrame(() => requestAnimationFrame(start));
setTimeout(start, 1000);
