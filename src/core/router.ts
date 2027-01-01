import { PILLARS } from '../data/pillars';
import { PillarId } from '../data/types';
import { getArticleBySlug, getArticlesByPillar } from '../data/articles';
import {
  EDITORIAL_PUBLISHER_ABSOLUTE_URL,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_SCHEMA_DESCRIPTION,
} from '../data/authors';
import { renderBaseLayout, BaseLayoutOptions } from '../templates/layouts/base';
import { renderHomePage } from '../templates/pages/home';
import { renderPillarHubPage } from '../templates/pages/pillar-hub';
import { renderArticlePage } from '../templates/pages/article';
import { renderAboutPage } from '../templates/pages/about';
import { renderSpanishHomePage } from '../templates/pages/spanish-home';
import { renderEditorialPolicyPage } from '../templates/pages/editorial-policy';
import { renderAuthorPage } from '../templates/pages/author';
import { renderContactPage } from '../templates/pages/contact';
import { renderPrivacyPage } from '../templates/pages/privacy';
import { renderTermsPage } from '../templates/pages/terms';
import { renderNotFoundPage } from '../templates/pages/not-found';
import { buildPageSchemaGraph } from '../schemas/graph';
import { SPANISH_ARTICLES, getSpanishArticleBySlug, ENGLISH_TO_SPANISH_MAP, SPANISH_TO_ENGLISH_MAP } from '../data/spanish-articles';
import { renderMasterSitemapXml } from '../feeds/sitemap';
import { renderRobotsTxt } from '../feeds/robots';
import { renderLlmsTxt } from '../feeds/llms-txt';
import { renderRssFeed } from '../feeds/rss';
import { handleContactSubmission } from '../api/contact';
import { handleAffiliateRedirect, handleLeadCapture } from '../api/affiliate-redirect';
import { LOGO_WEBP_BYTES, LOGO_WEBP_96_BYTES, FAVICON_PNG_BYTES } from '../assets/logo-helper';
import { generateOpenGraphSvg } from '../assets/og-card';
import { getCacheHeaders } from './cache';
import { handleIndexNowApi } from './indexnow';
import { SITE_CONFIG } from '../config/site';

export async function routeRequest(request: Request, url: URL, env?: any): Promise<Response> {
  const pathname = url.pathname;
  const adsenseClient = (env?.ADSENSE_PUB_ID || SITE_CONFIG.adsensePublisherId || '').trim();
  const renderPage = (opts: BaseLayoutOptions) => renderBaseLayout({ ...opts, adsenseClient });

  // 1. Direct Edge-Native In-Memory Logo & Favicon Assets (Zero Outbound Latency)
  if (pathname === '/assets/logo.webp' || pathname === '/assets/logo.png') {
    return new Response(LOGO_WEBP_BYTES, {
      status: 200,
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  }

  if (pathname === '/assets/logo-96.webp') {
    return new Response(LOGO_WEBP_96_BYTES, {
      status: 200,
      headers: {
        'Content-Type': 'image/webp',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  }

  if (pathname === '/favicon.ico' || pathname === '/favicon.png') {
    return new Response(FAVICON_PNG_BYTES, {
      status: 200,
      headers: {
        'Content-Type': 'image/png',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  }

  // 1b. Dynamic Edge OpenGraph Visual Asset Cards (/assets/cards/:slug.svg)
  if (pathname.startsWith('/assets/cards/') && pathname.endsWith('.svg')) {
    const slug = pathname.replace('/assets/cards/', '').replace('.svg', '');
    const article = getArticleBySlug(slug) || getSpanishArticleBySlug(slug);
    if (article) {
      const svg = generateOpenGraphSvg(article);
      return new Response(svg, {
        status: 200,
        headers: {
          'Content-Type': 'image/svg+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      });
    }
  }

  // 2. Virtual Feeds, RSS, Ads.txt & Robots
  if (pathname === '/robots.txt') {
    return new Response(renderRobotsTxt(), {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
    });
  }

  if (pathname === '/ads.txt' && adsenseClient) {
    const pubId = adsenseClient.startsWith('ca-pub-') ? adsenseClient.slice(3) : adsenseClient.startsWith('pub-') ? adsenseClient : `pub-${adsenseClient}`;
    return new Response(`google.com, ${pubId}, DIRECT, f08c47fec0942fa0\n`, {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
    });
  }

  if (pathname === '/llms.txt') {
    return new Response(renderLlmsTxt(), {
      status: 200,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=86400' },
    });
  }

  if (pathname === '/sitemap.xml') {
    return new Response(renderMasterSitemapXml(), {
      status: 200,
      headers: getCacheHeaders('sitemap'),
    });
  }

  if (pathname === '/feed.xml' || pathname === '/rss.xml') {
    return new Response(renderRssFeed(), {
      status: 200,
      headers: {
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600, s-maxage=43200, stale-while-revalidate=86400',
      },
    });
  }

  // 2b. IndexNow Key Verification Route for Bing & Search Engines
  const indexNowKey = env?.INDEXNOW_KEY || SITE_CONFIG.indexNowKey;
  if (
    pathname === `/${indexNowKey}.txt` ||
    pathname === '/indexnow.txt' ||
    pathname === '/indexnow-key.txt' ||
    pathname === '/.well-known/indexnow-key.txt'
  ) {
    return new Response(indexNowKey, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=86400',
        'X-Robots-Tag': 'noindex',
      },
    });
  }

  // 3. Edge API Endpoints
  if (pathname === '/api/contact') {
    return handleContactSubmission(request);
  }

  if (pathname === '/api/lead-capture') {
    return handleLeadCapture(request);
  }

  if (pathname === '/api/indexnow') {
    return handleIndexNowApi(request, env);
  }

  // 4. Outbound Affiliate Referral Redirects (/out/{brand})
  if (pathname.startsWith('/out/')) {
    const brandSlug = pathname.replace('/out/', '').replace(/\/$/, '');
    return handleAffiliateRedirect(brandSlug);
  }

  // 5. English Homepage (/) & Site Search (/?s=...)
  if (pathname === '/' || pathname === '') {
    const searchQuery = (url.searchParams.get('s') || '').trim();
    const canonical = `${SITE_CONFIG.url}/`;
    const homeTitle = searchQuery
      ? `Search "${searchQuery}" | ${SITE_CONFIG.name}`
      : `Aloe Vera Guides, INCI Audits & Plant Care | ${SITE_CONFIG.name}`;
    const homeDesc = 'Educational botanical guides for pure aloe vera skincare, aloin safety literature, plant cultivation, and INCI ingredient desk audits.';

    const schema = buildPageSchemaGraph({
      breadcrumbs: [],
      canonicalUrl: canonical,
      pageTitle: homeTitle,
      pageDescription: homeDesc,
      pageType: 'WebPage',
      inLanguage: 'en-US',
    });

    const html = renderPage({
      title: homeTitle,
      metaDescription: homeDesc,
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderHomePage(searchQuery),
      noindex: Boolean(searchQuery),
      lang: 'en',
      hreflangs: [
        { lang: 'x-default', url: `${SITE_CONFIG.url}/` },
        { lang: 'en', url: `${SITE_CONFIG.url}/` },
        { lang: 'es', url: `${SITE_CONFIG.url}/es/` },
      ],
      switchUrl: '/es/',
    });

    const headers = getCacheHeaders('html');
    if (searchQuery) {
      headers.set('X-Robots-Tag', 'noindex, follow');
    }
    return new Response(html, { status: 200, headers });
  }

  // 5b. Spanish Edition Homepage (/es/ or /es)
  if (pathname === '/es/' || pathname === '/es') {
    const canonical = `${SITE_CONFIG.url}/es/`;
    const homeTitle = `Guías de Sábila, Cultivo y Auditorías INCI | ${SITE_CONFIG.name}`;
    const homeDesc = 'Guías educativas basadas en literatura revisada por pares sobre la sábila (aloe vera), eliminación segura de aloína, cultivo y auditorías de ingredientes INCI.';

    const schema = buildPageSchemaGraph({
      breadcrumbs: [{ name: 'Inicio', url: '/es/' }],
      canonicalUrl: canonical,
      pageTitle: homeTitle,
      pageDescription: homeDesc,
      pageType: 'WebPage',
      inLanguage: 'es-ES',
    });

    const html = renderPage({
      title: homeTitle,
      metaDescription: homeDesc,
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderSpanishHomePage(),
      lang: 'es',
      hreflangs: [
        { lang: 'x-default', url: `${SITE_CONFIG.url}/` },
        { lang: 'en', url: `${SITE_CONFIG.url}/` },
        { lang: 'es', url: `${SITE_CONFIG.url}/es/` },
      ],
      switchUrl: '/',
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 6. About & Editorial Standards (/about/)
  if (pathname === '/about/' || pathname === '/about') {
    const canonical = `${SITE_CONFIG.url}/about/`;
    const schema = buildPageSchemaGraph({
      breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'About Aloe Daily', url: '/about/' }],
      canonicalUrl: canonical,
      pageTitle: `About & Editorial Standards | ${SITE_CONFIG.name}`,
      pageDescription: 'Learn about Aloe Daily, our non-medical editorial mission, literature sourcing principles, and INCI ingredient desk audit methodology.',
      pageType: 'AboutPage',
    });

    const html = renderPage({
      title: `About & Editorial Standards | ${SITE_CONFIG.name}`,
      metaDescription: 'Learn about Aloe Daily, our non-medical editorial mission, literature sourcing principles, and INCI ingredient desk audit methodology.',
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderAboutPage(),
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 6b. Dedicated Editorial & Fact-Checking Policy (/editorial-policy/)
  if (pathname === '/editorial-policy/' || pathname === '/editorial-policy') {
    const canonical = `${SITE_CONFIG.url}/editorial-policy/`;
    const schema = buildPageSchemaGraph({
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'About Aloe Daily', url: '/about/' },
        { name: 'Editorial & Fact-Checking Policy', url: '/editorial-policy/' },
      ],
      canonicalUrl: canonical,
      pageTitle: `Editorial & Fact-Checking Policy | ${SITE_CONFIG.name}`,
      pageDescription: 'Our non-medical documentation standards covering primary literature citations, INCI ingredient desk audits, disclosures, and corrections.',
      pageType: 'AboutPage',
    });

    const html = renderPage({
      title: `Editorial & Fact-Checking Policy | ${SITE_CONFIG.name}`,
      metaDescription: 'Our non-medical documentation standards covering primary literature citations, INCI ingredient desk audits, disclosures, and corrections.',
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderEditorialPolicyPage(),
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 6c. Dedicated Editorial Standards & Publisher Profile (/author — exact canonical URL, no trailing slash)
  if (pathname === '/author') {
    const canonical = EDITORIAL_PUBLISHER_ABSOLUTE_URL;
    const schema = buildPageSchemaGraph({
      breadcrumbs: [
        { name: 'Home', url: '/' },
        { name: 'Editorial Standards & Publisher Profile', url: '/author' },
      ],
      canonicalUrl: canonical,
      pageTitle: `Editorial Standards & Publisher Profile | ${SITE_CONFIG.name}`,
      pageDescription: EDITORIAL_PUBLISHER_SCHEMA_DESCRIPTION,
      pageType: 'ProfilePage',
    });

    const html = renderPage({
      title: `Editorial Standards & Publisher Profile | ${SITE_CONFIG.name}`,
      metaDescription: EDITORIAL_PUBLISHER_SCHEMA_DESCRIPTION,
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderAuthorPage(),
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 7. Editorial & Media Contact (/contact/)
  if (pathname === '/contact/' || pathname === '/contact') {
    const canonical = `${SITE_CONFIG.url}/contact/`;
    const schema = buildPageSchemaGraph({
      breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact/' }],
      canonicalUrl: canonical,
      pageTitle: `Contact & Corrections | ${SITE_CONFIG.name}`,
      pageDescription: `Submit source corrections, INCI formulation updates, or press inquiries to ${EDITORIAL_PUBLISHER_NAME} at contact@aloedaily.com.`,
      pageType: 'ContactPage',
    });

    const html = renderPage({
      title: `Contact & Corrections | ${SITE_CONFIG.name}`,
      metaDescription: `Submit source corrections, INCI formulation updates, or press inquiries to ${EDITORIAL_PUBLISHER_NAME} at contact@aloedaily.com.`,
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderContactPage(),
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 8. Privacy Policy (/privacy/)
  if (pathname === '/privacy/' || pathname === '/privacy') {
    const canonical = `${SITE_CONFIG.url}/privacy/`;
    const schema = buildPageSchemaGraph({
      breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Privacy Policy', url: '/privacy/' }],
      canonicalUrl: canonical,
      pageTitle: `Privacy Policy & Data Governance | ${SITE_CONFIG.name}`,
      pageDescription: 'Aloe Daily data protection, Google AdSense advertising cookies disclosure, CCPA/GDPR compliance, and affiliate disclosure.',
      pageType: 'WebPage',
    });

    const html = renderPage({
      title: `Privacy Policy & Data Governance | ${SITE_CONFIG.name}`,
      metaDescription: 'Aloe Daily data protection, Google AdSense advertising cookies disclosure, CCPA/GDPR compliance, and affiliate disclosure.',
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderPrivacyPage(),
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 9. Terms of Service (/terms/)
  if (pathname === '/terms/' || pathname === '/terms') {
    const canonical = `${SITE_CONFIG.url}/terms/`;
    const schema = buildPageSchemaGraph({
      breadcrumbs: [{ name: 'Home', url: '/' }, { name: 'Terms of Service', url: '/terms/' }],
      canonicalUrl: canonical,
      pageTitle: `Terms of Service & Disclaimers | ${SITE_CONFIG.name}`,
      pageDescription: 'Terms of service, non-medical educational disclaimer, FDA compliance notice, and INCI desk audit guidelines for AloeDaily.com.',
      pageType: 'WebPage',
    });

    const html = renderPage({
      title: `Terms of Service & Disclaimers | ${SITE_CONFIG.name}`,
      metaDescription: 'Terms of service, non-medical educational disclaimer, FDA compliance notice, and INCI desk audit guidelines for AloeDaily.com.',
      canonicalUrl: canonical,
      schemaJson: schema,
      contentHtml: renderTermsPage(),
    });

    return new Response(html, { status: 200, headers: getCacheHeaders('html') });
  }

  // 11. Pillar Hub Routes (/:pillar/)
  const PILLAR_SEO_TITLES: Record<PillarId, string> = {
    skincare: `Aloe Vera Skincare Guide | ${SITE_CONFIG.name}`,
    'hair-care': `Aloe Vera for Hair & Scalp Guide | ${SITE_CONFIG.name}`,
    health: `Aloe Vera Juice Safety & Digestion Guide | ${SITE_CONFIG.name}`,
    cultivation: `Aloe Vera Plant Care & Cultivation Guide | ${SITE_CONFIG.name}`,
    audits: `Pure Aloe Vera Gel INCI Audits | ${SITE_CONFIG.name}`,
  };

  const segments = pathname.replace(/^\/+|\/+$/g, '').split('/');
  
  if (segments.length === 1) {
    const pillarId = segments[0] as PillarId;
    const pillar = PILLARS[pillarId];

    if (pillar) {
      const canonical = `${SITE_CONFIG.url}/${pillar.slug}/`;
      const articles = getArticlesByPillar(pillar.id);
      const itemListElements = articles.map(a => ({
        name: a.title,
        url: `${SITE_CONFIG.url}/${a.pillar}/${a.slug}/`,
        description: a.metaDescription,
      }));

      const pageSeoTitle = PILLAR_SEO_TITLES[pillar.id] || pillar.title;

      const schema = buildPageSchemaGraph({
        breadcrumbs: [{ name: 'Home', url: '/' }, { name: pillar.shortTitle, url: `/${pillar.slug}/` }],
        canonicalUrl: canonical,
        pageTitle: `${pageSeoTitle} | ${SITE_CONFIG.name}`,
        pageDescription: pillar.metaDescription,
        pageType: 'CollectionPage',
        itemListElements,
      });

      const html = renderPage({
        title: pageSeoTitle,
        metaDescription: pillar.metaDescription,
        canonicalUrl: canonical,
        schemaJson: schema,
        contentHtml: renderPillarHubPage(pillar),
      });

      return new Response(html, { status: 200, headers: getCacheHeaders('html') });
    }
  }

  // 11b. Spanish Article Spoke Routes (/es/:pillar/:slug/)
  if (segments.length === 3 && segments[0] === 'es') {
    const [, pillarSegment, slugSegment] = segments;
    const article = getSpanishArticleBySlug(slugSegment);

    if (article && article.pillar === pillarSegment) {
      const canonical = `${SITE_CONFIG.url}/es/${article.pillar}/${article.slug}/`;
      const enPartner = SPANISH_TO_ENGLISH_MAP[article.slug];
      const partnerUrl = enPartner ? `${SITE_CONFIG.url}/${enPartner.pillar}/${enPartner.slug}/` : undefined;

      const hreflangs = partnerUrl ? [
        { lang: 'x-default', url: partnerUrl },
        { lang: 'en', url: partnerUrl },
        { lang: 'es', url: canonical },
      ] : [
        { lang: 'x-default', url: canonical },
        { lang: 'es', url: canonical },
      ];

      const schema = buildPageSchemaGraph({
        article,
        breadcrumbs: [
          { name: 'Inicio', url: '/es/' },
          { name: article.pillar, url: `/es/` },
          { name: article.title, url: canonical },
        ],
        canonicalUrl: canonical,
        pageTitle: article.metaTitle,
        pageDescription: article.metaDescription,
        inLanguage: 'es-ES',
      });

      const cardUrl = `${SITE_CONFIG.url}/assets/cards/${article.slug}.svg`;
      const html = renderPage({
        title: article.metaTitle,
        metaDescription: article.metaDescription,
        canonicalUrl: canonical,
        schemaJson: schema,
        contentHtml: renderArticlePage(article, 'es'),
        ogType: 'article',
        ogImage: cardUrl,
        ogImageAlt: `${article.title} — ${SITE_CONFIG.name}`,
        publishedTime: `${article.publishedAt}T08:00:00Z`,
        modifiedTime: `${article.updatedAt}T10:00:00Z`,
        lang: 'es',
        hreflangs,
        switchUrl: partnerUrl || '/',
      });

      return new Response(html, { status: 200, headers: getCacheHeaders('html') });
    }
  }

  // 12. Article Spoke Routes (/:pillar/:slug/)
  if (segments.length === 2) {
    const [pillarSegment, slugSegment] = segments;
    const article = getArticleBySlug(slugSegment);

    if (article && article.pillar === pillarSegment) {
      const canonical = `${SITE_CONFIG.url}/${article.pillar}/${article.slug}/`;
      const pillar = PILLARS[article.pillar];
      const esPartner = ENGLISH_TO_SPANISH_MAP[article.slug];
      const esUrl = esPartner ? `${SITE_CONFIG.url}/es/${esPartner.pillar}/${esPartner.slug}/` : undefined;

      const hreflangs = esUrl ? [
        { lang: 'x-default', url: canonical },
        { lang: 'en', url: canonical },
        { lang: 'es', url: esUrl },
      ] : [
        { lang: 'x-default', url: canonical },
        { lang: 'en', url: canonical },
      ];

      const schema = buildPageSchemaGraph({
        article,
        breadcrumbs: [
          { name: 'Home', url: '/' },
          { name: pillar.shortTitle, url: `/${pillar.slug}/` },
          { name: article.title, url: `/${article.pillar}/${article.slug}/` },
        ],
        canonicalUrl: canonical,
        pageTitle: article.metaTitle,
        pageDescription: article.metaDescription,
      });

      const cardUrl = `${SITE_CONFIG.url}/assets/cards/${article.slug}.svg`;
      const html = renderPage({
        title: article.metaTitle,
        metaDescription: article.metaDescription,
        canonicalUrl: canonical,
        schemaJson: schema,
        contentHtml: renderArticlePage(article, 'en'),
        ogType: 'article',
        ogImage: cardUrl,
        ogImageAlt: `${article.title} — ${SITE_CONFIG.name}`,
        publishedTime: `${article.publishedAt}T08:00:00Z`,
        modifiedTime: `${article.updatedAt}T10:00:00Z`,
        lang: 'en',
        hreflangs,
        switchUrl: esUrl || '/es/',
      });

      return new Response(html, { status: 200, headers: getCacheHeaders('html') });
    }
  }

  // 13. 404 Fallback with explicit noindex and no self-canonical
  const notFoundHtml = renderBaseLayout({
    title: 'Page Not Found (404)',
    metaDescription: 'The requested botanical protocol was not found on AloeDaily.',
    canonicalUrl: `${SITE_CONFIG.url}/`,
    noindex: true,
    schemaJson: {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: '404 Page Not Found',
      description: 'The requested botanical protocol was not found on AloeDaily.',
    },
    contentHtml: renderNotFoundPage(),
  });

  const notFoundHeaders = getCacheHeaders('html');
  notFoundHeaders.set('X-Robots-Tag', 'noindex, nofollow');
  return new Response(notFoundHtml, { status: 404, headers: notFoundHeaders });
}
