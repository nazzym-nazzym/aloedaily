import { Author } from './types';

export const EDITORIAL_PUBLISHER_URL = '/author';
export const EDITORIAL_PUBLISHER_ABSOLUTE_URL = 'https://aloedaily.com/author';
export const EDITORIAL_PUBLISHER_ENTITY_ID = 'https://aloedaily.com/author#editorial-publisher';
export const EDITORIAL_PUBLISHER_NAME = 'AloeDaily Editorial & Research Desk';
export const EDITORIAL_PUBLISHER_ROLE = 'Independent Botanical & Ingredient Documentation Publisher (Non-Medical)';
export const EDITORIAL_PUBLISHER_EMAIL = 'contact@aloedaily.com';
export const EDITORIAL_PUBLISHER_SHORT_BIO =
  'AloeDaily Editorial & Research Desk is an independent, non-medical botanical and cosmetic-ingredient documentation publisher. Our editors are not licensed physicians, dermatologists, or analytical chemists; we synthesize peer-reviewed PubMed/NTP literature, IASC purity standards, university horticulture extensions, and public INCI ingredient labels for general educational reference.';
export const EDITORIAL_PUBLISHER_SCHEMA_DESCRIPTION =
  'Independent, non-medical botanical and cosmetic-ingredient documentation publisher synthesizing peer-reviewed PubMed/NTP literature, IASC purity standards, university horticulture guides, and INCI ingredient label audits.';

export const EDITORIAL_PUBLISHER_ES_BYLINE =
  'Equipo Editorial de AloeDaily (Publicación Educativa No Médica)';
export const EDITORIAL_PUBLISHER_ES_BIO =
  'Equipo Editorial de AloeDaily es una publicación educativa independiente y no médica dedicada a la documentación botánica y de ingredientes cosméticos. Nuestros editores no son médicos con licencia, dermatólogos ni químicos analíticos; sintetizamos literatura revisada por pares de PubMed/NTP, estándares de pureza del IASC, guías universitarias de horticultura y declaraciones públicas INCI para referencia educativa general.';

export const EDITORIAL_PUBLISHER: Author = {
  id: 'editorial-publisher',
  name: EDITORIAL_PUBLISHER_NAME,
  credentials: 'Non-Medical Botanical & INCI Documentation',
  role: EDITORIAL_PUBLISHER_ROLE,
  organization: 'Aloe Daily',
  alumniOf: 'PubMed/NCBI Literature, NTP Monographs, IASC Standards & University Extension Guides',
  bio: EDITORIAL_PUBLISHER_SHORT_BIO,
  avatarUrl: '/assets/logo-96.webp',
  isMedicalReviewer: false,
};

// Map all editorial author IDs cleanly to the single transparent publisher entity
export const AUTHORS: Record<string, Author> = {
  'editorial-publisher': EDITORIAL_PUBLISHER,
  'botanical-research-desk': EDITORIAL_PUBLISHER,
  'horticulture-desk': EDITORIAL_PUBLISHER,
  'formulation-desk': EDITORIAL_PUBLISHER,
};
