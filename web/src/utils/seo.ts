export type JsonLdNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface PersonSchemaInput {
  siteUrl: string;
  name: string;
  jobTitle: string;
  worksFor: string;
  alumniOf: string;
  location: string;
  sameAs: readonly string[];
  knowsAbout: readonly string[];
}

export interface TechArticleSchemaInput {
  siteUrl: string;
  url: string;
  headline: string;
  description: string;
  imageUrl: string;
  datePublished?: string;
  dateModified?: string;
  section?: string;
  keywords?: readonly string[];
  wordCount?: number;
}

function normalizeOrigin(siteUrl: string): string {
  return new URL(siteUrl).origin;
}

export function personId(siteUrl: string): string {
  return `${normalizeOrigin(siteUrl)}/#person`;
}

export function websiteId(siteUrl: string): string {
  return `${normalizeOrigin(siteUrl)}/#website`;
}

export function personSchema(input: PersonSchemaInput): JsonLdNode {
  const origin = normalizeOrigin(input.siteUrl);
  return {
    '@type': 'Person',
    '@id': personId(origin),
    name: input.name,
    url: `${origin}/`,
    jobTitle: input.jobTitle,
    worksFor: {
      '@type': 'Organization',
      name: input.worksFor,
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: input.alumniOf,
    },
    homeLocation: {
      '@type': 'Place',
      name: input.location,
    },
    sameAs: [...input.sameAs],
    knowsAbout: [...input.knowsAbout],
  };
}

export function websiteSchema(
  siteUrl: string,
  name: string,
  alternateName: string,
  description: string,
): JsonLdNode {
  const origin = normalizeOrigin(siteUrl);
  return {
    '@type': 'WebSite',
    '@id': websiteId(origin),
    url: `${origin}/`,
    name,
    alternateName,
    description,
    inLanguage: 'id-ID',
    publisher: {
      '@id': personId(origin),
    },
  };
}

export function profilePageSchema(
  siteUrl: string,
  url: string,
  name: string,
  description: string,
): JsonLdNode {
  return {
    '@type': 'ProfilePage',
    url,
    name,
    description,
    inLanguage: 'id-ID',
    mainEntity: {
      '@id': personId(siteUrl),
    },
  };
}

export function techArticleSchema(input: TechArticleSchemaInput): JsonLdNode {
  const node: JsonLdNode = {
    '@type': 'TechArticle',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': input.url,
    },
    url: input.url,
    headline: input.headline,
    description: input.description,
    image: input.imageUrl,
    inLanguage: 'id-ID',
    author: {
      '@id': personId(input.siteUrl),
    },
    publisher: {
      '@id': personId(input.siteUrl),
    },
  };

  if (input.datePublished) {
    node.datePublished = input.datePublished;
  }
  if (input.dateModified) {
    node.dateModified = input.dateModified;
  }
  if (input.section) {
    node.articleSection = input.section;
  }
  if (input.keywords && input.keywords.length > 0) {
    node.keywords = [...input.keywords];
  }
  if (typeof input.wordCount === 'number' && input.wordCount > 0) {
    node.wordCount = input.wordCount;
  }

  return node;
}

export function breadcrumbSchema(items: readonly BreadcrumbItem[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function serializeJsonLd(nodes: JsonLdNode | readonly JsonLdNode[]): string {
  const payload = Array.isArray(nodes)
    ? nodes.length === 1
      ? { '@context': 'https://schema.org', ...nodes[0] }
      : { '@context': 'https://schema.org', '@graph': nodes }
    : { '@context': 'https://schema.org', ...nodes };

  return JSON.stringify(payload)
    .replaceAll('<', '\\u003c')
    .replaceAll('\u2028', '\\u2028')
    .replaceAll('\u2029', '\\u2029');
}
