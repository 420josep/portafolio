import { useEffect } from 'react';

import { SITE, getSiteUrl, type PageMeta } from '@/constants/seo';

function upsertMeta(attribute: 'name' | 'property', key: string, content: string): void {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.append(element);
  }

  element.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let element = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

  if (!element) {
    element = document.createElement('link');
    element.rel = 'canonical';
    document.head.append(element);
  }

  element.href = href;
}

/**
 * Per-page metadata without a helmet dependency: title, description, canonical
 * URL, Open Graph and Twitter cards are written straight to the document head
 * whenever the active route changes.
 */
export function useDocumentMeta(meta: PageMeta): void {
  useEffect(() => {
    const origin = getSiteUrl();
    const url = `${origin}${meta.path}`;
    const image = `${origin}${SITE.image}`;

    document.title = meta.title;

    upsertMeta('name', 'description', meta.description);
    upsertCanonical(url);

    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:site_name', SITE.name);
    upsertMeta('property', 'og:locale', SITE.locale);
    upsertMeta('property', 'og:title', meta.title);
    upsertMeta('property', 'og:description', meta.description);
    upsertMeta('property', 'og:url', url);
    upsertMeta('property', 'og:image', image);
    upsertMeta('property', 'og:image:alt', SITE.imageAlt);

    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', meta.title);
    upsertMeta('name', 'twitter:description', meta.description);
    upsertMeta('name', 'twitter:image', image);
  }, [meta]);
}
