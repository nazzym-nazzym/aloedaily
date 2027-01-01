import { FOOTER_NAV } from '../../config/navigation';
import { SITE_CONFIG } from '../../config/site';

export function renderFooter(lang: 'en' | 'es' = 'en'): string {
  const isEs = lang === 'es';
  const esPillarLabels: Record<string, string> = {
    '/skincare/': 'Cuidado Facial',
    '/hair-care/': 'Cabello y Cuero Cabelludo',
    '/health/': 'Salud y Jugo',
    '/cultivation/': 'Cuidado de la Planta',
    '/audits/': 'Auditorías de Pureza',
  };
  const pillarsHtml = FOOTER_NAV.pillars.map(
    (item) => `<li><a href="${item.href}">${isEs ? (esPillarLabels[item.href] || item.label) : item.label}</a></li>`
  ).join('');

  const toolsHtml = FOOTER_NAV.tools.map(
    (item) => `<li><a href="${item.href}">${item.label}</a></li>`
  ).join('');

  const esCompanyLabels: Record<string, string> = {
    '/about/': 'Acerca de AloeDaily',
    '/contact/': 'Contacto Editorial y Prensa',
    '/editorial-policy/': 'Política Editorial',
    '/author': 'Estándares Editoriales y Perfil',
    '/audits/': 'Metodología del Índice INCI',
    '/privacy/': 'Política de Privacidad',
    '/terms/': 'Términos de Servicio',
    '/feed.xml': 'Feed RSS',
  };
  const companyHtml = FOOTER_NAV.company.map(
    (item) => `<li><a href="${item.href}">${isEs ? (esCompanyLabels[item.href] || item.label) : item.label}</a></li>`
  ).join('');

  return `
    <footer role="contentinfo">
      <div class="container">
        <div class="footer-grid">
          <div>
            <div style="display: flex; align-items: center; gap: 0.65rem; margin-bottom: 0.85rem;">
              <img src="${SITE_CONFIG.logo}" alt="${SITE_CONFIG.name} Logo" width="36" height="36" loading="lazy" decoding="async" style="height: 2.25rem; width: 2.25rem; object-fit: contain; display: block; border-radius: 6px; background: rgba(255,255,255,0.08); padding: 2px;" />
              <span style="font-size: 1.4rem; font-weight: 800; color: #fff;">AloeDaily</span>
            </div>
            <p style="font-size: 0.875rem; color: #a7f3d0; line-height: 1.6; margin-bottom: 1.25rem;">
              ${isEs ? 'La autoridad científica diaria sobre la sábila (aloe vera), eliminación segura de aloína, cultivo y auditorías de pureza comercial.' : 'The definitive daily authority for botanical skincare protocols, pure aloe vera applications, aloin safety, cultivation, and independent retail product purity audits.'}
            </p>
            <div style="font-size: 0.8rem; color: #6ee7b7; border-left: 2px solid #059669; padding-left: 0.75rem;">
              ${isEs
                ? 'Compilado por <a href="/author" style="color: #a7f3d0; font-weight: 600; text-decoration: underline;">Equipo Editorial de AloeDaily (Publicación Educativa No Médica)</a>.'
                : 'Compiled by <a href="/author" style="color: #a7f3d0; font-weight: 600; text-decoration: underline;">AloeDaily Editorial &amp; Research Desk</a> (Non-Medical Publisher).'}
            </div>
          </div>

          <nav aria-label="${isEs ? 'Navegación de secciones principales' : 'Footer Verticals Navigation'}">
            <h2 style="color: #fff; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem;">${isEs ? 'Secciones' : 'Core Verticals'}</h2>
            <ul style="list-style: none; font-size: 0.875rem; display: flex; flex-direction: column; gap: 0.6rem;">
              ${pillarsHtml}
            </ul>
          </nav>

          <nav aria-label="${isEs ? 'Herramientas interactivas' : 'Footer Utilities Navigation'}">
            <h2 style="color: #fff; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem;">${isEs ? 'Herramientas' : 'Interactive Utilities'}</h2>
            <ul style="list-style: none; font-size: 0.875rem; display: flex; flex-direction: column; gap: 0.6rem;">
              ${toolsHtml}
            </ul>
          </nav>

          <nav aria-label="${isEs ? 'Estándares y contacto' : 'Footer Company & Legal Navigation'}">
            <h2 style="color: #fff; font-size: 0.95rem; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 1rem;">${isEs ? 'Estándares y Contacto' : 'Standards & Contact'}</h2>
            <ul style="list-style: none; font-size: 0.875rem; display: flex; flex-direction: column; gap: 0.6rem;">
              ${companyHtml}
            </ul>
          </nav>
        </div>

        <!-- Compliance & Regulatory Disclosure Matrix -->
        <div style="border-top: 1px solid #047857; padding-top: 1.5rem; margin-top: 1.5rem; font-size: 0.75rem; color: #6ee7b7; line-height: 1.65;">
          <p style="margin-bottom: 0.5rem;"><strong>Editorial Independence:</strong> ${SITE_CONFIG.disclaimer.editorial}</p>
          <p style="margin-bottom: 0.5rem;"><strong>Medical Disclosure:</strong> ${SITE_CONFIG.disclaimer.medical}</p>
          <p style="margin-bottom: 0.5rem;"><strong>FDA Notice:</strong> ${SITE_CONFIG.disclaimer.fda}</p>
          <p style="margin-bottom: 0.5rem;"><strong>Affiliate & Advertising Disclosure:</strong> ${SITE_CONFIG.disclaimer.affiliate}</p>
          <p style="margin-bottom: 0.75rem;"><strong>Imagery & Depictions:</strong> ${SITE_CONFIG.disclaimer.model}</p>
          
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; color: #a7f3d0; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 0.75rem; margin-top: 0.75rem;">
            <span>&copy; ${new Date().getFullYear()} ${SITE_CONFIG.name} (${SITE_CONFIG.domain}). All rights reserved.</span>
            <span>Independent Non-Medical Publisher &bull; <a href="mailto:${SITE_CONFIG.contactEmail}" style="color: #a7f3d0;">${SITE_CONFIG.contactEmail}</a></span>
          </div>
        </div>
      </div>
    </footer>
  `;
}
