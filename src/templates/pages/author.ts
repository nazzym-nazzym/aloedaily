import {
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_ROLE,
} from '../../data/authors';
import { PILLARS } from '../../data/pillars';
import { SITE_CONFIG } from '../../config/site';

export function renderAuthorPage(): string {
  const hubsHtml = Object.values(PILLARS)
    .map(
      (pillar) => `
      <a href="/${pillar.slug}/" class="card" style="padding: 1.25rem;">
        <span class="badge-pill" style="font-size: 0.7rem; width: fit-content; margin-bottom: 0.5rem;">${pillar.shortTitle}</span>
        <h3 style="font-size: 1.05rem; color: #064e3b; margin-bottom: 0.35rem;">${pillar.title}</h3>
        <p style="font-size: 0.85rem; color: #57534e; line-height: 1.45; margin-bottom: 0.75rem; flex-grow: 1;">${pillar.tagline}</p>
        <span style="font-size: 0.825rem; font-weight: 700; color: #047857; margin-top: auto;">Explore ${pillar.shortTitle} &rarr;</span>
      </a>
    `
    )
    .join('');

  return `
    <div style="background: linear-gradient(180deg, #ecfdf5 0%, #fafaf9 100%); padding: 3.5rem 0 2.5rem; border-bottom: 1px solid #e7e5e4;">
      <div class="container" style="max-width: 860px;">
        <nav aria-label="Breadcrumb" style="margin-bottom: 1.25rem;">
          <ol style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem; list-style: none; padding: 0; margin: 0; font-size: 0.85rem; color: #78716c;">
            <li><a href="/" style="color: #047857;">Home</a></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li aria-current="page" style="color: #44403c; font-weight: 600;">Editorial Standards &amp; Publisher Profile</li>
          </ol>
        </nav>

        <div style="display: flex; gap: 1.5rem; align-items: center; flex-wrap: wrap;">
          <img
            src="/assets/logo-96.webp"
            alt="${EDITORIAL_PUBLISHER_NAME} emblem"
            width="96"
            height="96"
            fetchpriority="high"
            decoding="async"
            style="width: 6rem; height: 6rem; border-radius: 9999px; object-fit: cover; border: 3px solid #059669; box-shadow: 0 4px 14px rgba(5,150,105,0.2); background: #ffffff;"
          />
          <div style="flex: 1; min-width: 260px;">
            <span class="badge-pill" style="margin-bottom: 0.5rem;">Publisher Entity &amp; Editorial Standards</span>
            <h1 style="font-size: clamp(1.9rem, 4vw, 2.65rem); color: #064e3b; margin: 0.15rem 0 0.35rem; line-height: 1.2;">
              ${EDITORIAL_PUBLISHER_NAME}
            </h1>
            <p style="font-size: 1.05rem; font-weight: 600; color: #047857; margin: 0 0 0.5rem;">
              ${EDITORIAL_PUBLISHER_ROLE}
            </p>
            <div style="font-size: 0.9rem; color: #57534e;">
              Published under <strong>${SITE_CONFIG.name}</strong> (<a href="/" style="color: #047857;">${SITE_CONFIG.domain}</a>) &bull; Contact: <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857; font-weight: 600;">${EDITORIAL_PUBLISHER_EMAIL}</a>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="article-container" style="max-width: 860px; padding: 3rem 1.25rem 5rem;">
      <!-- Section 2: Strict Non-Medical Scope -->
      <section id="non-medical-scope" style="margin-bottom: 2.75rem; background: #fffbeb; border: 1px solid #fcd34d; border-left: 4px solid #d97706; border-radius: 0.75rem; padding: 1.5rem;">
        <h2 style="font-size: 1.45rem; color: #78350f; margin-bottom: 0.65rem;">Strict Non-Medical Scope</h2>
        <p style="font-size: 1rem; color: #451a03; line-height: 1.65; margin-bottom: 0.75rem;">
          <strong>${EDITORIAL_PUBLISHER_NAME}</strong> is an independent, non-medical botanical and cosmetic-ingredient documentation publisher. Our editors are <strong>not</strong> licensed physicians, dermatologists, pharmacists, clinical toxicologists, or analytical chemists.
        </p>
        <p style="font-size: 0.95rem; color: #451a03; line-height: 1.65; margin: 0;">
          Every article, estimator, and guide published on ${SITE_CONFIG.domain} is strictly for general educational reference—never medical diagnosis, treatment, cure, prevention, or clinical dosing advice. Always consult a qualified healthcare professional before ingesting botanical products, altering medications, or applying topical ingredients to broken, infected, or medically treated skin.
        </p>
      </section>

      <!-- Section 3: Literature & Horticulture Sources -->
      <section id="sources" style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.6rem; color: #064e3b; margin-bottom: 0.9rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Literature &amp; Horticulture Sources
        </h2>
        <p class="prose" style="font-size: 1.02rem; color: #292524; line-height: 1.7; margin-bottom: 1rem;">
          Rather than relying on unverified anecdotes or invented expert personas, our editorial process compiles and summarizes publicly available primary documentation across four reference pillars:
        </p>
        <ul style="font-size: 0.98rem; color: #292524; line-height: 1.7; padding-left: 1.4rem;">
          <li style="margin-bottom: 0.5rem;"><strong>PubMed / NCBI Peer-Reviewed Publications:</strong> Observational studies, systematic reviews, and randomized trials cited with PubMed IDs (PMIDs) or DOIs so readers can inspect source evidence directly.</li>
          <li style="margin-bottom: 0.5rem;"><strong>National Toxicology Program (NTP) Monographs:</strong> Publicly released safety and toxicology evaluations covering whole-leaf non-decolorized aloe extracts and anthraquinone compounds (such as NTP TR 577).</li>
          <li style="margin-bottom: 0.5rem;"><strong>International Aloe Science Council (IASC) Benchmarks:</strong> Published industry purity criteria, including the under-10 ppm aloin limit for oral aloe products and inner-fillet verification frameworks.</li>
          <li style="margin-bottom: 0.5rem;"><strong>University Agricultural Extension Guides:</strong> Established horticulture literature addressing xerophyte physiology, soil drainage kinetics, pest prevention, and sustainable harvesting of <em>Aloe barbadensis Miller</em>.</li>
        </ul>
      </section>

      <!-- Section 4: Honest INCI & Certification Methodology -->
      <section id="methodology" style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.6rem; color: #064e3b; margin-bottom: 0.9rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Honest INCI &amp; Certification Methodology
        </h2>
        <p class="prose" style="font-size: 1.02rem; color: #292524; line-height: 1.7; margin-bottom: 1rem;">
          <strong>The AloeDaily Purity Index&trade;</strong> is a desk-research documentation rubric—<strong>not</strong> a physical wet-lab testing program. We do <strong>not</strong> operate proprietary spectroscopy, HPLC chromatography, NMR equipment, or human clinical trials.
        </p>
        <p class="prose" style="font-size: 1.02rem; color: #292524; line-height: 1.7; margin-bottom: 1rem;">
          Instead, commercial product reviews evaluate publicly verifiable documentation:
        </p>
        <div class="grid-cols-2" style="gap: 1rem;">
          <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.15rem;">
            <h3 style="font-size: 1.05rem; color: #064e3b; margin-bottom: 0.35rem;">INCI Ingredient Statements</h3>
            <p style="font-size: 0.9rem; color: #44403c; line-height: 1.5; margin: 0;">Checking ingredient ordering, base juice vs. reconstituted powder disclosures, thickening agents (e.g., carbomers vs. xanthan gum), drying alcohols, dyes, and fragrance.</p>
          </div>
          <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.15rem;">
            <h3 style="font-size: 1.05rem; color: #064e3b; margin-bottom: 0.35rem;">Specifications &amp; Certification Lookups</h3>
            <p style="font-size: 0.9rem; color: #44403c; line-height: 1.5; margin: 0;">Cross-checking manufacturer specification sheets, declared aloe percentages, preservation systems, packaging formats, and public third-party registries (IASC, USDA Organic).</p>
          </div>
        </div>
      </section>

      <!-- Section 5: Advertising Independence, FDA Disclaimer & Corrections -->
      <section id="independence-and-corrections" style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.6rem; color: #064e3b; margin-bottom: 0.9rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Advertising Independence, Disclosures &amp; Corrections
        </h2>
        <p class="prose" style="font-size: 1.02rem; color: #292524; line-height: 1.7; margin-bottom: 1rem;">
          ${SITE_CONFIG.name} is reader-accessible at no cost and may be supported by display advertising (including Google AdSense) and affiliate referral links. Brands cannot pay for product inclusion, preview drafts, or purchase higher scores on The AloeDaily Purity Index&trade;.
        </p>
        <p class="prose" style="font-size: 0.98rem; color: #292524; line-height: 1.65; margin-bottom: 1.25rem; background: #f5f5f4; border: 1px solid #e7e5e4; border-radius: 0.65rem; padding: 1rem 1.25rem;">
          <strong>Affiliate Disclosure:</strong> ${SITE_CONFIG.disclaimer.affiliate}
        </p>

        <div style="background: #fef2f2; border: 1px solid #fecaca; border-left: 4px solid #dc2626; border-radius: 0.75rem; padding: 1.35rem 1.5rem; margin-bottom: 1.5rem;">
          <h3 style="font-size: 1.1rem; color: #991b1b; margin: 0 0 0.45rem;">FDA &amp; Non-Medical Disclaimer</h3>
          <p style="font-size: 0.92rem; color: #7f1d1d; line-height: 1.6; margin: 0 0 0.5rem;">${SITE_CONFIG.disclaimer.fda}</p>
          <p style="font-size: 0.92rem; color: #7f1d1d; line-height: 1.6; margin: 0;">${SITE_CONFIG.disclaimer.medical}</p>
        </div>

        <div style="background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 0.85rem; padding: 1.5rem;">
          <h3 style="font-size: 1.15rem; color: #064e3b; margin: 0 0 0.5rem;">Corrections, Source Updates &amp; Contact</h3>
          <p style="font-size: 0.95rem; color: #065f46; line-height: 1.6; margin-bottom: 0.75rem;">
            Notice a broken citation, formulation change, outdated INCI list, or factual error? Email our editorial desk directly and we will verify the primary source and update the page with a revised timestamp.
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; font-size: 0.92rem;">
            <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #064e3b; font-weight: 700; text-decoration: underline;">${EDITORIAL_PUBLISHER_EMAIL}</a>
            <span style="color: #6ee7b7;">&bull;</span>
            <a href="/editorial-policy/" style="color: #047857; font-weight: 600;">Editorial &amp; Fact-Checking Policy &rarr;</a>
            <span style="color: #6ee7b7;">&bull;</span>
            <a href="/about/" style="color: #047857; font-weight: 600;">About ${SITE_CONFIG.name} &rarr;</a>
            <span style="color: #6ee7b7;">&bull;</span>
            <a href="/contact/" style="color: #047857; font-weight: 600;">Contact Form &rarr;</a>
          </div>
        </div>
      </section>

      <!-- Links to the 5 Topical Hubs -->
      <section id="topical-hubs">
        <h2 style="font-size: 1.55rem; color: #064e3b; margin-bottom: 1.15rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          Explore Our 5 Topical Hubs
        </h2>
        <div class="grid-cols-2" style="gap: 1.25rem;">
          ${hubsHtml}
        </div>
      </section>
    </div>
  `;
}
