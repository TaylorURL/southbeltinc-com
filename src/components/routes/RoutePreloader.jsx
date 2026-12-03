import { useEffect } from 'react';

// Fetches a route's chunk on hover, touch or focus, and every chunk once the browser is idle.
// The idle sweep is skipped on save-data and 2G connections.
export default function RoutePreloader({ preload, preloadAll }) {
  useEffect(() => {
    const fromEvent = (event) => {
      const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!link || link.target === '_blank' || link.hasAttribute('download')) return;
      const url = new URL(link.href, window.location.href);
      if (url.origin === window.location.origin) preload(url.pathname);
    };

    document.addEventListener('pointerover', fromEvent, { passive: true });
    document.addEventListener('touchstart', fromEvent, { passive: true });
    document.addEventListener('focusin', fromEvent);

    const connection = navigator.connection;
    const thrifty = Boolean(
      connection && (connection.saveData || /2g/.test(connection.effectiveType || ''))
    );
    const schedule =
      window.requestIdleCallback || ((callback) => window.setTimeout(callback, 1500));
    const cancel = window.cancelIdleCallback || window.clearTimeout;
    let idle = null;
    const sweep = () => {
      idle = schedule(preloadAll);
    };
    if (!thrifty) {
      if (document.readyState === 'complete') sweep();
      else window.addEventListener('load', sweep, { once: true });
    }

    return () => {
      document.removeEventListener('pointerover', fromEvent);
      document.removeEventListener('touchstart', fromEvent);
      document.removeEventListener('focusin', fromEvent);
      window.removeEventListener('load', sweep);
      if (idle !== null) cancel(idle);
    };
  }, [preload, preloadAll]);

  return null;
}
