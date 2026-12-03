import { useEffect, useRef } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

// Scrolls to the top on a route change, but puts the saved position back on back (POP), since the router turns off the browser's own.
// Anchor links are left alone, focus follows the scroll, and the jump is instant so a new page does not glide up.
export default function ScrollToTop() {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const previous = useRef(key);
  const lastPath = useRef(pathname);

  useEffect(() => {
    const store = positions.current;
    const leaving = previous.current;
    previous.current = key;
    return () => store.set(leaving, window.scrollY);
  }, [key]);

  useEffect(() => {
    const samePage = lastPath.current === pathname;
    lastPath.current = pathname;
    if (hash && navigationType !== 'POP') {
      // The router does not scroll to a fragment, and its target may still be loading,
      // so it is looked for over a few frames.
      let frame = 0;
      let tries = 0;
      const id = decodeURIComponent(hash.slice(1));
      const seek = () => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ block: 'start', behavior: samePage ? 'smooth' : 'instant' });
          return;
        }
        if (tries++ < 90) frame = window.requestAnimationFrame(seek);
      };
      seek();
      return () => window.cancelAnimationFrame(frame);
    }
    if (hash) return undefined;
    if (navigationType === 'POP') {
      window.scrollTo({ top: positions.current.get(key) ?? 0, behavior: 'instant' });
      return undefined;
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    const main = document.getElementById('main');
    if (main) main.focus({ preventScroll: true });
    return undefined;
  }, [pathname, hash, key, navigationType]);

  return null;
}
