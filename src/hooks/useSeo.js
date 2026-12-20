import { useEffect } from 'react';
import { BUSINESS_INFO } from '../data/businessInfo';

function upsertMetaTag(attrName, attrValue, content) {
  if (!content) return;
  let el = document.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url) {
  let link = document.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

/**
 * Updates document title, meta tags, canonical link, and route-specific JSON-LD schema.
 */
export function useSeo({ title, description, keywords, canonicalPath = '/', schema }) {
  useEffect(() => {
    if (title) {
      document.title = title;
      upsertMetaTag('property', 'og:title', title);
    }
    if (description) {
      upsertMetaTag('name', 'description', description);
      upsertMetaTag('property', 'og:description', description);
    }
    if (keywords) {
      upsertMetaTag('name', 'keywords', keywords);
    }

    const fullCanonical = `${BUSINESS_INFO.siteUrl}${canonicalPath}`;
    upsertCanonical(fullCanonical);
    upsertMetaTag('property', 'og:url', fullCanonical);

    if (schema) {
      let scriptEl = document.getElementById('route-structured-data');
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.type = 'application/ld+json';
        scriptEl.id = 'route-structured-data';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(schema);
    }
  }, [title, description, keywords, canonicalPath, schema]);
}
