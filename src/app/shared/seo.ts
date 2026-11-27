import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { PORTFOLIO, isTodo } from '../data/portfolio.data';

/** Writes title, meta, Open Graph / Twitter tags and JSON-LD from the data file. Runs during prerender. */
@Injectable({ providedIn: 'root' })
export class Seo {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  apply(): void {
    const { seo, person, links, experience, education } = PORTFOLIO;
    const siteUrl = isTodo(seo.siteUrl) ? null : seo.siteUrl;
    const ogImage = isTodo(seo.ogImage) ? null : seo.ogImage;

    this.title.setTitle(seo.title);

    const tags: { name?: string; property?: string; content: string }[] = [
      { name: 'description', content: seo.description },
      { name: 'author', content: person.name },
      { name: 'theme-color', content: '#0A0B0F' },
      { property: 'og:type', content: 'profile' },
      { property: 'og:title', content: seo.title },
      { property: 'og:description', content: seo.description },
      { property: 'og:site_name', content: person.name },
      { property: 'og:locale', content: 'en_IN' },
      { name: 'twitter:card', content: ogImage ? 'summary_large_image' : 'summary' },
      { name: 'twitter:title', content: seo.title },
      { name: 'twitter:description', content: seo.description },
    ];
    if (siteUrl) tags.push({ property: 'og:url', content: siteUrl });
    if (ogImage) {
      tags.push({ property: 'og:image', content: ogImage }, { name: 'twitter:image', content: ogImage });
    }
    for (const t of tags) {
      this.meta.updateTag(t, t.name ? `name="${t.name}"` : `property="${t.property}"`);
    }

    if (siteUrl) {
      let canonical = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (!canonical) {
        canonical = this.doc.createElement('link');
        canonical.rel = 'canonical';
        this.doc.head.appendChild(canonical);
      }
      canonical.href = siteUrl;
    }

    const sameAs = [links.linkedin.href, links.github.href].filter((h): h is string => !isTodo(h));
    const jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: person.name,
      jobTitle: person.role,
      email: `mailto:${person.email}`,
      ...(siteUrl ? { url: siteUrl } : {}),
      address: {
        '@type': 'PostalAddress',
        addressLocality: person.city,
        addressRegion: person.region,
        addressCountry: person.country,
      },
      worksFor: { '@type': 'Organization', name: experience.company },
      alumniOf: { '@type': 'CollegeOrUniversity', name: education.school },
      knowsAbout: ['Angular', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets', 'Playwright'],
      sameAs,
    };

    let script = this.doc.getElementById('person-jsonld');
    if (!script) {
      script = this.doc.createElement('script');
      script.id = 'person-jsonld';
      script.setAttribute('type', 'application/ld+json');
      this.doc.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }
}
