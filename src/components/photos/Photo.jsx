import { useCallback, useState } from 'react';
import { photo } from '../../constants/photos/PhotoConstants';

// `sizes` must give the rendered width at each breakpoint; the full-viewport default only suits full-bleed bands.
// Priority photos skip the fade: the shell already drew them, and fading would blink them out.
export default function Photo({
  name,
  alt,
  sizes = '100vw',
  className = '',
  position,
  priority = false,
}) {
  const { src, srcSet, width, height } = photo(name);
  const [loaded, setLoaded] = useState(false);
  const reveal = useCallback(() => setLoaded(true), []);
  // A photo already in the cache can finish before the handler below is
  // listening, so the element is checked once it exists as well.
  const check = useCallback((img) => {
    if (img?.complete) setLoaded(true);
  }, []);
  const fades = !priority;
  return (
    <img
      ref={fades ? check : undefined}
      onLoad={fades ? reveal : undefined}
      onError={fades ? reveal : undefined}
      data-loaded={fades && loaded ? '' : undefined}
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={fades ? `photo-reveal ${className}`.trim() : className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
