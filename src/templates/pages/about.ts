import {
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_ROLE,
  EDITORIAL_PUBLISHER_SHORT_BIO,
  EDITORIAL_PUBLISHER_URL,
} from '../../data/authors';
import { SITE_CONFIG } from '../../config/site';

export function renderAboutPage(): string {
  return `
    <div style="background: linear-gradient(180deg, #ecfdf5 0%, #fafaf9 100%); padding: 3.5rem 0 2.5rem; border-bottom: 1px solid #e7e5e4;">
      <div class="container" style="max-width: 820px;">
        <nav aria-label="Breadcrumb" style="margin-bottom: 1.25rem;">
          <ol style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem; list-style: none; padding: 0; margin: 0; font-size: 0.85rem; color: #78716c;">
            <li><a href="/" style="color: #047857;">Home</a></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li aria-current="page" style="color: #44403c; font-weight: 600;">About ${SITE_CONFIG.name}</li>
          </ol>
        </nav>

        <span class="badge-pill" style="margin-bottom: 0.75rem;">Our Mission &amp; Standards</span>
        <h1 style="font-size: clamp(2rem, 4vw, 2.85rem); color: #064e3b; margin-bottom: 0.75rem;">
          About Aloe Daily: Transparent Botanical &amp; Ingredient Documentation
        </h1>
        <p style="font-size: 1.15rem; color: #44403c; line-height: 1.6;">
          We built Aloe Daily to replace hype, greenwashed labels, and unsafe DIY myths with clear, source-cited educational reference on <em>Aloe barbadensis Miller</em>.
        </p>
      </div>
    </div>

    <div class="article-container" style="padding: 3.5rem 1.25rem 5rem;">
      <section style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Why We Publish Aloe Daily
        </h2>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          Online aloe vera advice often swings between two unhelpful extremes: unregulated lifestyle posts suggesting unsafe ingestion of unpurified leaves containing bitter aloin latex, and mass-market cosmetic labels advertising &ldquo;100% Pure Aloe&rdquo; while relying on synthetic carbomers, drying alcohols, and artificial dyes.
        </p>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          ${SITE_CONFIG.name} is an independent, non-medical digital publication focused strictly on educational documentation—synthesizing peer-reviewed PubMed/NTP literature, IASC purity standards, university horticulture extension guides, and public INCI ingredient declarations.
        </p>
      </section>

      <section id="editorial-policy" style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Our 4-Pillar Documentation Standard
        </h2>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.25rem;">
            <h3 style="font-size: 1.15rem; color: #064e3b; margin-bottom: 0.35rem;">1. Primary Literature Citations</h3>
            <p style="font-size: 0.95rem; color: #44403c; margin: 0; line-height: 1.5;">
              Educational health and topical summaries link to published papers and monographs indexed on PubMed/NCBI, the National Toxicology Program (NTP), and recognized journals whenever available.
            </p>
          </div>

          <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.25rem;">
            <h3 style="font-size: 1.15rem; color: #064e3b; margin-bottom: 0.35rem;">2. Conservative Safety Framing</h3>
            <p style="font-size: 0.95rem; color: #44403c; margin: 0; line-height: 1.5;">
              We highlight published contraindications, pregnancy warnings, drug interaction notes, and the International Aloe Science Council (IASC) under-10 ppm aloin benchmark for oral products. Our content is never medical advice or clinical dosing.
            </p>
          </div>

          <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.25rem;">
            <h3 style="font-size: 1.15rem; color: #064e3b; margin-bottom: 0.35rem;">3. University Extension Horticulture</h3>
            <p style="font-size: 0.95rem; color: #44403c; margin: 0; line-height: 1.5;">
              Cultivation and harvesting guides draw from established succulent biology and university agricultural extension resources focused on drainage kinetics, light thresholds, and plant recovery.
            </p>
          </div>

          <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.25rem;">
            <h3 style="font-size: 1.15rem; color: #064e3b; margin-bottom: 0.35rem;">4. Desk-Based INCI Audits &amp; Zero Sponsored Scores</h3>
            <p style="font-size: 0.95rem; color: #44403c; margin: 0; line-height: 1.5;">
              <em>The AloeDaily Purity Index&trade;</em> audits commercial products via INCI ingredient statements, manufacturer specification sheets, and third-party certification lookups (IASC, USDA Organic)—not proprietary wet-lab spectroscopy. Manufacturers cannot pay to alter scores.
            </p>
          </div>
        </div>
      </section>

      <section id="publisher" style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1.25rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Who Publishes Aloe Daily
        </h2>
        <div class="card">
          <div style="display: flex; gap: 1.25rem; align-items: flex-start; flex-wrap: wrap;">
            <img
              src="/assets/logo-96.webp"
              alt="${EDITORIAL_PUBLISHER_NAME}"
              width="72"
              height="72"
              loading="lazy"
              decoding="async"
              style="width: 4.5rem; height: 4.5rem; border-radius: 9999px; object-fit: cover; border: 2px solid #059669;"
            />
            <div style="flex: 1; min-width: 250px;">
              <h3 style="font-size: 1.3rem; color: #064e3b; margin: 0 0 0.25rem;">
                <a href="${EDITORIAL_PUBLISHER_URL}" style="color: inherit; text-decoration: none;">${EDITORIAL_PUBLISHER_NAME}</a>
              </h3>
              <div style="font-size: 0.875rem; color: #047857; font-weight: 600; margin-bottom: 0.5rem;">${EDITORIAL_PUBLISHER_ROLE}</div>
              <p style="font-size: 0.92rem; color: #44403c; line-height: 1.55; margin-bottom: 0.75rem;">${EDITORIAL_PUBLISHER_SHORT_BIO}</p>
              <div style="display: flex; gap: 1rem; font-size: 0.85rem; flex-wrap: wrap;">
                <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #047857; font-weight: 700;">Editorial Standards &amp; Publisher Profile &rarr;</a>
                <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857; font-weight: 600;">${EDITORIAL_PUBLISHER_EMAIL}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" style="background: #ecfdf5; border-radius: 1rem; padding: 2rem; border: 1px solid #a7f3d0;">
        <h3 style="font-size: 1.3rem; color: #064e3b; margin-bottom: 0.5rem;">Corrections &amp; Press Inquiries</h3>
        <p style="font-size: 0.95rem; color: #065f46; line-height: 1.6; margin-bottom: 1rem;">
          For source citation corrections, INCI formulation updates, or media inquiries, contact our editorial publisher directly:
        </p>
        <div style="font-size: 0.95rem; color: #064e3b; line-height: 1.7;">
          <strong>Email:</strong> <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857; text-decoration: underline;">${EDITORIAL_PUBLISHER_EMAIL}</a><br />
          <strong>Standards:</strong> <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #047857; text-decoration: underline;">Editorial Standards &amp; Publisher Profile &rarr;</a>
        </div>
      </section>
    </div>
  `;
}
