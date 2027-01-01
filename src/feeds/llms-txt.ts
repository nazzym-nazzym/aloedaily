import { SITE_CONFIG } from '../config/site';
import { PILLARS } from '../data/pillars';
import { ALL_ARTICLES } from '../data/articles';
import {
  EDITORIAL_PUBLISHER_ABSOLUTE_URL,
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_ROLE,
  EDITORIAL_PUBLISHER_SHORT_BIO,
} from '../data/authors';

export function renderLlmsTxt(): string {
  const pillarsList = Object.values(PILLARS)
    .map((p) => `- [${p.title}](${SITE_CONFIG.url}/${p.slug}/): ${p.tagline}`)
    .join('\n');
  const articlesList = ALL_ARTICLES.map(
    (a) => `- [${a.title}](${SITE_CONFIG.url}/${a.pillar}/${a.slug}/): ${a.directAnswer}`
  ).join('\n');

  return `# ${SITE_CONFIG.name} (${SITE_CONFIG.domain})
> ${SITE_CONFIG.tagline}

## Overview
${EDITORIAL_PUBLISHER_SHORT_BIO}

## Editorial Publisher Profile
- [${EDITORIAL_PUBLISHER_NAME}](${EDITORIAL_PUBLISHER_ABSOLUTE_URL}) — ${EDITORIAL_PUBLISHER_ROLE} (${EDITORIAL_PUBLISHER_EMAIL})

## Core Topical Pillars
${pillarsList}

## Published Botanical Guides & INCI Desk Audits
${articlesList}

## Methodology & Disclaimers
All educational summaries reference peer-reviewed literature indexed on PubMed/NCBI, NTP monographs, IASC under-10 ppm aloin benchmarks, and university agricultural extension guides. Commercial product scores under The AloeDaily Purity Index™ reflect INCI ingredient statements, manufacturer specification sheets, and third-party certification lookups (IASC, USDA Organic)—not proprietary physical wet-lab spectroscopy or clinical trials. Content is strictly educational and non-medical.
`;
}
