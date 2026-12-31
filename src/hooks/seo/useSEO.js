import { useEffect } from 'react';
import { company, indexable } from '../../constants/companies/CompanyConstants';

// Writes every head tag as each route mounts: title, description, canonical, robots, Open Graph and JSON-LD.
// Meta tags are reused; JSON-LD scripts carry `data-seo` and are removed on unmount. Titles get no brand suffix.

const SEO_MARK = 'data-seo';

/** Finds the tag identified by `key="value"`, creating it if the document has none. */
function upsertTag(tagName, key, value) {
  let element = document.head.querySelector(`${tagName}[${key}="${value}"]`);
  if (!element) {
    element = document.createElement(tagName);
    element.setAttribute(key, value);
    element.setAttribute(SEO_MARK, '');
    document.head.appendChild(element);
  }
  return element;
}

function setMeta(key, value, content) {
  if (!content) return;
  upsertTag('meta', key, value).setAttribute('content', content);
}

function setLink(rel, href) {
  if (!href) return;
  upsertTag('link', 'rel', rel).setAttribute('href', href);
}

function setJsonLd(data) {
  if (!data) return;
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute(SEO_MARK, '');
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

// `jsonLd` is one object or a list. In a route's `metadata`, a null `canonical` leaves the tag alone,
// for the 404 page that answers at no one address, and an unset `robots` makes the route indexable.
export function useSEO(metadata, jsonLd) {
  const { title, description, canonical, robots, openGraph } = metadata;
  const ogType = (openGraph && openGraph.type) || 'website';

  useEffect(() => {
    const fullTitle = title || company.name;
    const canonicalUrl = canonical == null ? null : `${company.url}${canonical}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    // Written on every route, so a route after the noindex 404 is indexable again.
    // While `indexable` in CompanyConstants.js is off, every route says noindex.
    setMeta('name', 'robots', indexable ? robots || 'index, follow' : 'noindex, nofollow');
    setLink('canonical', canonicalUrl);

    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', canonicalUrl);
    setMeta('property', 'og:type', ogType);
    setMeta('property', 'og:site_name', company.name);
    setMeta('property', 'og:image', `${company.url}/brand/og.png`);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);

    const blocks = [jsonLd].flat().filter(Boolean);
    blocks.forEach(setJsonLd);

    return () => {
      document.head.querySelectorAll(`script[${SEO_MARK}]`).forEach((node) => node.remove());
    };
  }, [title, description, canonical, robots, ogType, jsonLd]);
}
