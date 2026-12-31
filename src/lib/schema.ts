/**
 * schema.org blocks, emitted as JSON-LD by BaseLayout.
 *
 * The Person is the one entity every page refers back to: the home page
 * declares it in full, and each post names it as author by its @id, so a
 * search engine or an assistant ties the essays to the same person as the CV.
 */

import type { CollectionEntry } from 'astro:content';
import {
  EMAIL,
  PROFILES,
  localizePath,
  postLang,
  postPath,
  type Lang,
} from '@/i18n';
import { PAPERS } from '@/i18n/papers';

const SITE = 'https://diegosaid.com';
const PERSON_ID = `${SITE}/#person`;
const WEBSITE_ID = `${SITE}/#website`;

export function person() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Diego Anaya',
    jobTitle: 'AI Systems & Software Engineer',
    email: `mailto:${EMAIL}`,
    url: `${SITE}/`,
    sameAs: PROFILES.map((profile) => profile.url),
    worksFor: [
      {
        '@type': 'Organization',
        name: 'Mundo Cognitivo',
        url: 'https://mundocognitivo.com',
      },
      {
        '@type': 'Organization',
        name: 'CAM Grupo',
        url: 'https://www.camgrupo.com',
      },
      {
        '@type': 'Organization',
        name: 'Century 21 CAM Grupo',
        url: 'https://www.camgrupo.com',
      },
    ],
    memberOf: {
      '@type': 'Organization',
      name: 'CANACO SERVYTUR Puerto Vallarta',
      url: 'https://canacopv.org',
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'University of Colorado Boulder',
        url: 'https://www.colorado.edu',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Harvard Business School Online',
        url: 'https://online.hbs.edu',
      },
      {
        '@type': 'EducationalOrganization',
        name: 'Universidad Autónoma de Querétaro',
        url: 'https://www.uaq.mx',
      },
    ],
    knowsAbout: [
      'Artificial Intelligence Systems',
      'AI Agents',
      'Software Engineering',
      'Business Process Automation',
      'Local LLM Inference',
      'Cloud Infrastructure',
      'Data Pipelines',
      'Real Estate Technology',
      'KV-Cache Compression',
      'Symbolic Algorithms',
    ],
  };
}

export function website(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: 'Diego Anaya',
    url: `${SITE}${localizePath('/', lang)}`,
    inLanguage: ['es', 'en'],
    author: { '@id': PERSON_ID },
  };
}

export function blogPosting(post: CollectionEntry<'blog'>, image: string) {
  const { title, excerpt, date, tags } = post.data;
  const url = `${SITE}${postPath(post)}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description: excerpt,
    datePublished: date.toISOString(),
    inLanguage: postLang(post),
    url,
    mainEntityOfPage: url,
    image: `${SITE}${image}`,
    keywords: tags.join(', '),
    author: {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Diego Anaya',
      url: `${SITE}/`,
    },
    isPartOf: { '@id': WEBSITE_ID },
  };
}

export function papersCollection(lang: Lang) {
  const page = PAPERS[lang];
  const url = `${SITE}${localizePath('/papers/', lang)}`;
  const items = page.sections.flatMap((section) => section.papers);
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: page.meta.title,
    description: page.meta.description,
    url,
    inLanguage: lang,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: items.map((paper, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'ScholarlyArticle',
          name: paper.title,
          author: paper.authors.map((author) => ({
            '@type': 'Person',
            name: author.name,
            ...(author.self ? { '@id': PERSON_ID } : {}),
          })),
          ...(paper.doi
            ? {
                identifier: `https://doi.org/${paper.doi}`,
                sameAs: `https://doi.org/${paper.doi}`,
              }
            : {}),
          url: paper.links[0]?.href.startsWith('http')
            ? paper.links[0].href
            : `${SITE}${paper.links[0]?.href ?? ''}`,
        },
      })),
    },
  };
}
