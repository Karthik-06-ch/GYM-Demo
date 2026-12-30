import { useEffect } from 'react';
import { SITE_CONFIG } from '../site.config';

interface PageMetaProps {
  title: string;
  description: string;
  path: string;
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function PageMeta({ title, description, path }: PageMetaProps) {
  useEffect(() => {
    const demoPrefix = SITE_CONFIG.demoMode ? `[${SITE_CONFIG.demoTitleTag}] ` : '';
    const fullTitle = `${demoPrefix}${title} — ${SITE_CONFIG.brand.name}`;
    document.title = fullTitle;

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:title', fullTitle);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:type', 'website');
    upsertMeta('property', 'og:url', `${window.location.origin}${path}`);
    upsertMeta('property', 'og:site_name', SITE_CONFIG.brand.name);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', fullTitle);
    upsertMeta('name', 'twitter:description', description);

    // LocalBusiness + HealthClub structured data
    const schemaId = 'apex-pulse-jsonld';
    let scriptEl = document.getElementById(schemaId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = schemaId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': ['LocalBusiness', 'HealthClub'],
      name: SITE_CONFIG.brand.name,
      description: SITE_CONFIG.brand.tagline,
      url: window.location.origin,
      telephone: SITE_CONFIG.contact.phoneDisplay,
      email: SITE_CONFIG.contact.email,
      foundingDate: SITE_CONFIG.brand.estYear,
      priceRange: SITE_CONFIG.brand.priceRange,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Plot 42, 2nd Floor, Image Gardens Road, Madhapur',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        postalCode: '500081',
        addressCountry: 'IN',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          opens: '05:30',
          closes: '22:30',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Sunday'],
          opens: '06:00',
          closes: '12:00',
        },
      ],
      sameAs: SITE_CONFIG.social.map((s) => s.url),
    };

    scriptEl.textContent = JSON.stringify(schemaData);
  }, [title, description, path]);

  return null;
}
