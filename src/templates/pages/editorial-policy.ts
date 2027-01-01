import {
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_URL,
} from '../../data/authors';
import { SITE_CONFIG } from '../../config/site';

export function renderEditorialPolicyPage(): string {
  return `
    <div style="background: linear-gradient(180deg, #ecfdf5 0%, #fafaf9 100%); padding: 3.5rem 0 2.5rem; border-bottom: 1px solid #e7e5e4;">
      <div class="container" style="max-width: 820px;">
        <nav aria-label="Breadcrumb" style="margin-bottom: 1.25rem;">
          <ol style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem; list-style: none; padding: 0; margin: 0; font-size: 0.85rem; color: #78716c;">
            <li><a href="/" style="color: #047857;">Home</a></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li><a href="/about/" style="color: #047857;">About</a></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li aria-current="page" style="color: #44403c; font-weight: 600;">Editorial Policy</li>
          </ol>
        </nav>

        <span class="badge-pill" style="margin-bottom: 0.75rem;">Documentation Standards</span>
        <h1 style="font-size: clamp(2rem, 4vw, 2.85rem); color: #064e3b; margin-bottom: 0.75rem;">
          Editorial &amp; Fact-Checking Policy
        </h1>
        <p style="font-size: 1.15rem; color: #44403c; line-height: 1.6;">
          How ${EDITORIAL_PUBLISHER_NAME} compiles literature summaries, plant-care guides, and INCI ingredient desk audits for educational reference.
        </p>
      </div>
    </div>

    <div class="article-container" style="padding: 3.5rem 1.25rem 5rem;">
      <section style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          1. Primary Scientific Literature Requirement
        </h2>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          Every health-adjacent, topical, and safety statement published on ${SITE_CONFIG.domain} is referenced against publicly accessible primary literature indexed on PubMed/NCBI, National Toxicology Program (NTP) monographs, International Aloe Science Council (IASC) purity benchmarks (&lt;10 ppm aloin for oral products), or university agricultural extension guides.
        </p>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          Where primary studies are cited, we include PubMed IDs (PMIDs) or DOIs so readers and professionals can inspect the underlying study scope, limitations, and sample sizes directly.
        </p>
      </section>

      <section style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          2. Single Non-Medical Editorial Publisher
        </h2>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          All content is compiled and maintained by <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #047857; font-weight: 600;">${EDITORIAL_PUBLISHER_NAME}</a>, an independent, non-medical botanical and cosmetic-ingredient documentation publisher. Our editors are not licensed physicians, dermatologists, pharmacists, clinical toxicologists, or analytical chemists, and our publication operates strictly as an educational documentation resource.
        </p>
      </section>

      <section style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          3. Honest INCI Desk Audits &amp; Zero Sponsored Scores
        </h2>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          Commercial products evaluated under <em>The AloeDaily Purity Index&trade;</em> are assessed solely via publicly available INCI ingredient statements, manufacturer specification sheets, and third-party certification registries (such as IASC and USDA Organic). We do <strong>not</strong> run proprietary wet-lab spectroscopy, HPLC testing, or clinical trials.
        </p>
        <ul style="font-size: 1.02rem; line-height: 1.7; color: #292524; padding-left: 1.5rem; margin-bottom: 1.25rem;">
          <li>Brands cannot pay for guaranteed inclusion or higher scores.</li>
          <li>Brands cannot preview, edit, or approve editorial copy prior to publication.</li>
          <li>Display advertising and affiliate links do not determine product scores.</li>
        </ul>
        <p class="prose" style="font-size: 1rem; line-height: 1.65; color: #292524;">
          <strong>Affiliate Disclosure:</strong> ${SITE_CONFIG.disclaimer.affiliate}
        </p>
      </section>

      <section id="corrections" style="margin-bottom: 3rem;">
        <h2 style="font-size: 1.75rem; color: #064e3b; margin-bottom: 1rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.4rem;">
          4. Corrections Policy &amp; Review Schedule
        </h2>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          Formulations, certifications, and published literature change over time. We periodically revisit educational reference estimators, aloin safety summaries, and INCI product audits, updating revision dates when material changes are made.
        </p>
        <p class="prose" style="font-size: 1.05rem; line-height: 1.7; color: #292524;">
          If you spot an inaccurate citation, misquoted PMID, or outdated INCI label, email <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857; font-weight: 600;">${EDITORIAL_PUBLISHER_EMAIL}</a>. Verified factual corrections are updated promptly.
        </p>
      </section>
    </div>
  `;
}
