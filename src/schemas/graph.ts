import { Article, BreadcrumbItem } from '../data/types';
import {
  EDITORIAL_PUBLISHER_ABSOLUTE_URL,
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_ENTITY_ID,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_SCHEMA_DESCRIPTION,
} from '../data/authors';
import { SITE_CONFIG } from '../config/site';
import { generateBreadcrumbSchema } from './breadcrumbs';
import { generateHowToSchema, generateFAQSchema } from './howto';

export const AUTHOR_PROFILE_DATE_CREATED = '2024-01-01T00:00:00+00:00';
export const AUTHOR_PROFILE_DATE_MODIFIED = '2027-01-01T00:00:00+00:00';

export function buildPageSchemaGraph(options: {
  article?: Article;
  breadcrumbs: BreadcrumbItem[];
  canonicalUrl: string;
  pageTitle: string;
  pageDescription: string;
  pageType?: 'WebPage' | 'AboutPage' | 'CollectionPage' | 'ProfilePage' | 'ContactPage';
  itemListElements?: { name: string; url: string; description?: string }[];
  inLanguage?: string;
}) {
  const {
    article,
    breadcrumbs,
    canonicalUrl,
    pageTitle,
    pageDescription,
    pageType = 'WebPage',
    itemListElements,
    inLanguage = 'en-US',
  } = options;

  const orgId = `${SITE_CONFIG.url}/#organization`;

  const organization = {
    '@type': 'Organization',
    '@id': orgId,
    name: SITE_CONFIG.name,
    alternateName: ['Aloe Daily', 'AloeDaily', 'Sábila Diario', 'AloeDaily en Español'],
    disambiguatingDescription:
      'Aloe Daily is an independent, non-medical botanical and cosmetic-ingredient documentation publisher focused on Aloe barbadensis Miller, published safety literature, horticulture guides, and INCI ingredient label audits.',
    url: `${SITE_CONFIG.url}/`,
    publishingPrinciples: EDITORIAL_PUBLISHER_ABSOLUTE_URL,
    correctionsPolicy: `${SITE_CONFIG.url}/editorial-policy/#corrections`,
    knowsLanguage: ['en', 'es'],
    logo: {
      '@type': 'ImageObject',
      url: SITE_CONFIG.logoAbsolute,
      width: 1200,
      height: 630,
    },
    foundingDate: `${SITE_CONFIG.foundedYear}`,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        email: EDITORIAL_PUBLISHER_EMAIL,
        contactType: 'editorial',
        availableLanguage: ['English', 'Spanish'],
      },
    ],
    knowsAbout: [
      'Aloe barbadensis Miller',
      'Botanical Literature Summaries',
      'Aloin Safety Benchmarks (IASC <10 ppm)',
      'Succulent Horticulture & Cultivation',
      'Cosmetic Ingredient (INCI) Label Auditing',
    ],
    sameAs: [
      SITE_CONFIG.social.pinterest,
      SITE_CONFIG.social.youtube,
      SITE_CONFIG.social.twitter,
    ],
  };

  const editorialPublisherEntity = {
    '@type': 'Organization',
    '@id': EDITORIAL_PUBLISHER_ENTITY_ID,
    name: EDITORIAL_PUBLISHER_NAME,
    url: EDITORIAL_PUBLISHER_ABSOLUTE_URL,
    email: `mailto:${EDITORIAL_PUBLISHER_EMAIL}`,
    description: EDITORIAL_PUBLISHER_SCHEMA_DESCRIPTION,
    parentOrganization: {
      '@type': 'Organization',
      '@id': orgId,
      name: SITE_CONFIG.name,
      url: `${SITE_CONFIG.url}/`,
    },
  };

  const editorialPublisherRef = {
    '@type': 'Organization',
    '@id': EDITORIAL_PUBLISHER_ENTITY_ID,
    name: EDITORIAL_PUBLISHER_NAME,
    url: EDITORIAL_PUBLISHER_ABSOLUTE_URL,
  };

  const mainOrgPublisherRef = {
    '@type': 'Organization',
    '@id': orgId,
    name: SITE_CONFIG.name,
    url: `${SITE_CONFIG.url}/`,
  };

  const website = {
    '@type': 'WebSite',
    '@id': `${SITE_CONFIG.url}/#website`,
    url: `${SITE_CONFIG.url}/`,
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    publisher: { '@id': orgId },
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_CONFIG.url}/?s={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  const graph: any[] = [organization, website];

  if (breadcrumbs.length > 0) {
    graph.push(generateBreadcrumbSchema(breadcrumbs, canonicalUrl));
  }

  if (article) {
    graph.push(editorialPublisherEntity);

    const webPageEntity: any = {
      '@type': 'WebPage',
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
      publisher: { '@id': orgId },
      ...(breadcrumbs.length > 0 ? { breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } } : {}),
      inLanguage,
    };
    graph.push(webPageEntity);

    const articleEntity: any = {
      '@type': 'Article',
      '@id': `${canonicalUrl}#article`,
      url: canonicalUrl,
      headline: article.title,
      description: article.metaDescription,
      datePublished: `${article.publishedAt}T08:00:00+00:00`,
      dateModified: `${article.updatedAt}T10:00:00+00:00`,
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': `${canonicalUrl}#webpage`,
      },
      isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
      publisher: mainOrgPublisherRef,
      author: editorialPublisherRef,
      image: {
        '@type': 'ImageObject',
        url: `${SITE_CONFIG.url}/assets/cards/${article.slug}.svg`,
        width: 1200,
        height: 630,
      },
      inLanguage,
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['.direct-answer-box', 'h1'],
      },
    };
    graph.push(articleEntity);

    if (article.howToSteps && article.howToSteps.length > 0) {
      graph.push(
        generateHowToSchema(
          article.title,
          article.howToSteps,
          article.howToTotalTime,
          article.howToTools,
          article.howToSupplies
        )
      );
    }

    if (article.faqs && article.faqs.length > 0) {
      graph.push(generateFAQSchema(article.faqs));
    }

    if (article.purityScorecard) {
      const sc = article.purityScorecard;
      const targetOfferUrl = sc.affiliateUrl.startsWith('http')
        ? sc.affiliateUrl
        : `${SITE_CONFIG.url}${sc.affiliateUrl}`;

      graph.push({
        '@type': 'Product',
        '@id': `${canonicalUrl}#product`,
        name: sc.productName,
        image: SITE_CONFIG.logoAbsolute,
        description: `${sc.productName} by ${sc.brandName} — INCI ingredient and certification desk audit by ${EDITORIAL_PUBLISHER_NAME}.`,
        brand: {
          '@type': 'Brand',
          name: sc.brandName,
        },
        offers: {
          '@type': 'Offer',
          url: targetOfferUrl,
          priceCurrency: 'USD',
          price: '19.99',
          availability: 'https://schema.org/InStock',
          seller: {
            '@type': 'Organization',
            name: sc.brandName,
          },
        },
        review: {
          '@type': 'Review',
          name: `${sc.productName} Formulation Purity Audit & Verdict`,
          reviewRating: {
            '@type': 'Rating',
            ratingValue: (sc.overallScore / 20).toFixed(1),
            bestRating: '5',
            worstRating: '1',
          },
          author: editorialPublisherRef,
          publisher: mainOrgPublisherRef,
          datePublished: `${article.publishedAt}T08:00:00+00:00`,
        },
        aggregateRating: {
          '@type': 'AggregateRating',
          ratingValue: (sc.overallScore / 20).toFixed(1),
          reviewCount: 1,
          bestRating: '5',
          worstRating: '1',
        },
      });
    }
  } else if (pageType === 'ProfilePage') {
    graph.push({
      '@type': 'ProfilePage',
      '@id': `${EDITORIAL_PUBLISHER_ABSOLUTE_URL}#profilepage`,
      url: EDITORIAL_PUBLISHER_ABSOLUTE_URL,
      name: pageTitle,
      description: pageDescription,
      dateCreated: AUTHOR_PROFILE_DATE_CREATED,
      dateModified: AUTHOR_PROFILE_DATE_MODIFIED,
      isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
      publisher: { '@id': orgId },
      ...(breadcrumbs.length > 0 ? { breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } } : {}),
      inLanguage,
      mainEntity: editorialPublisherEntity,
    });
  } else {
    const webPageNode: any = {
      '@type': pageType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: pageTitle,
      description: pageDescription,
      isPartOf: { '@id': `${SITE_CONFIG.url}/#website` },
      publisher: { '@id': orgId },
      ...(breadcrumbs.length > 0 ? { breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` } } : {}),
      inLanguage,
    };

    if (pageType === 'AboutPage') {
      webPageNode.mainEntity = { '@id': orgId };
    }

    graph.push(webPageNode);

    if (pageType === 'CollectionPage' && itemListElements && itemListElements.length > 0) {
      graph.push({
        '@type': 'ItemList',
        '@id': `${canonicalUrl}#itemlist`,
        name: pageTitle,
        description: pageDescription,
        numberOfItems: itemListElements.length,
        itemListElement: itemListElements.map((item, idx) => ({
          '@type': 'ListItem',
          position: idx + 1,
          name: item.name,
          url: item.url,
          description: item.description,
        })),
      });
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
