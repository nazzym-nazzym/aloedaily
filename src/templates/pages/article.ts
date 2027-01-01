import { Article } from '../../data/types';
import {
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_ES_BIO,
  EDITORIAL_PUBLISHER_ES_BYLINE,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_ROLE,
  EDITORIAL_PUBLISHER_SHORT_BIO,
  EDITORIAL_PUBLISHER_URL,
} from '../../data/authors';
import { PILLARS } from '../../data/pillars';
import { getArticleBySlug, getArticlesByPillar } from '../../data/articles';
import { renderAloinTimerScript } from '../../tools/aloin-timer';
import { renderDosageCalculatorScript } from '../../tools/dosage-calculator';

function computeReadTimeMinutes(article: Article): number {
  const htmlWords = article.htmlContent.replace(/<[^>]+>/g, ' ');
  const stepsWords = (article.howToSteps || []).map((s) => `${s.name} ${s.text}`).join(' ');
  const faqWords = (article.faqs || []).map((f) => `${f.question} ${f.answer}`).join(' ');
  const totalWords = `${article.directAnswer} ${htmlWords} ${stepsWords} ${faqWords}`
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(totalWords / 200));
}

function formatDate(dateStr: string, locale: string = 'en-US'): string {
  try {
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      const year = parseInt(parts[0], 10);
      const monthIndex = parseInt(parts[1], 10) - 1;
      const day = parseInt(parts[2], 10);
      const date = new Date(Date.UTC(year, monthIndex, day));
      return date.toLocaleDateString(locale, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
    }
  } catch (e) {}
  return dateStr;
}

export function renderArticlePage(article: Article, lang: 'en' | 'es' = 'en'): string {
  const isEs = lang === 'es';
  const isAudit = !isEs && article.pillar === 'audits';
  const pillar = PILLARS[article.pillar];
  const homeHref = isEs ? '/es/' : '/';
  const homeLabel = isEs ? 'Inicio' : 'Home';
  const hubHref = isEs ? '/es/' : `/${pillar.slug}/`;
  const hubLabel = isEs ? 'Guía de Sábila' : pillar.shortTitle;
  const dateLocale = isEs ? 'es-ES' : 'en-US';

  // Table of Contents
  const tocHtml = article.tableOfContents.map(
    (item) => `<li style="margin-bottom: 0.35rem;"><a href="#${item.id}" style="color: #047857; font-size: 0.95rem;">${item.title}</a></li>`
  ).join('');

  // HowTo Steps
  let howToHtml = '';
  if (article.howToSteps && article.howToSteps.length > 0) {
    const stepsList = article.howToSteps.map((step, idx) => `
      <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.85rem; padding: 1.25rem; margin-bottom: 1rem;">
        <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.4rem;">
          <span style="display: inline-flex; align-items: center; justify-content: center; width: 1.75rem; height: 1.75rem; border-radius: 9999px; background: #064e3b; color: #fff; font-size: 0.8rem; font-weight: 700;">${idx + 1}</span>
          <h3 style="font-size: 1.1rem; color: #064e3b; margin: 0;">${step.name}</h3>
        </div>
        <p style="font-size: 0.95rem; color: #44403c; line-height: 1.5; margin: 0; padding-left: 2.35rem;">${step.text}</p>
      </div>
    `).join('');

    howToHtml = `
      <div style="margin: 2rem 0;">
        <h2 style="font-size: 1.35rem; color: #064e3b; margin-bottom: 1rem;">${isEs ? 'Procedimiento Paso a Paso' : 'Step-by-Step Procedure'}</h2>
        ${stepsList}
      </div>
    `;
  }

  // Interactive Tool injection based on slug
  let toolEmbedHtml = '';
  if (article.slug === 'how-to-remove-aloin-from-aloe-leaf') {
    toolEmbedHtml = renderAloinTimerScript();
  } else if (article.slug === 'aloe-vera-juice-dosage-calculator') {
    toolEmbedHtml = renderDosageCalculatorScript();
  }

  // Purity Scorecard (if product audit article)
  let scorecardHtml = '';
  if (article.purityScorecard) {
    const sc = article.purityScorecard;
    scorecardHtml = `
      <div style="background: #ffffff; border: 2px solid #059669; border-radius: 1.25rem; padding: 2rem; margin: 2rem 0; box-shadow: 0 10px 25px -5px rgba(5,150,105,0.1);">
        <div style="display: flex; justify-content: space-between; align-items: flex-start; flex-wrap: wrap; gap: 1rem; margin-bottom: 1.25rem;">
          <div>
            <span style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #059669; letter-spacing: 0.05em;">The AloeDaily Purity Scorecard</span>
            <h2 style="font-size: 1.6rem; color: #064e3b; margin-top: 0.25rem;">${sc.productName}</h2>
            <div style="font-size: 0.95rem; color: #57534e;">Brand: <strong>${sc.brandName}</strong></div>
          </div>
          <div style="text-align: center; background: #ecfdf5; border: 1px solid #a7f3d0; border-radius: 1rem; padding: 0.75rem 1.25rem;">
            <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #047857;">Formulation Purity Score</div>
            <div style="font-size: 2.2rem; font-weight: 900; color: #064e3b; line-height: 1;">${sc.overallScore}<span style="font-size: 1.1rem; font-weight: 500; color: #059669;">/100</span></div>
          </div>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 1.5rem; background: #fafaf9; padding: 1rem; border-radius: 0.75rem;">
          <div>
            <div style="font-size: 0.75rem; color: #78716c; text-transform: uppercase;">Declared Aloe Base</div>
            <div style="font-size: 1.02rem; font-weight: 700; color: #064e3b;">${sc.declaredBaseLabel || `${sc.acemannanPercentage}% Declared Aloe Base`}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: #78716c; text-transform: uppercase;">Processing Method</div>
            <div style="font-size: 0.95rem; font-weight: 600; color: #44403c;">${sc.processingMethod}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: #78716c; text-transform: uppercase;">Preservative Safety</div>
            <div style="font-size: 1rem; font-weight: 700; color: ${sc.preservativeSafety === 'Clean' ? '#047857' : '#b91c1c'};">${sc.preservativeSafety}</div>
          </div>
          <div>
            <div style="font-size: 0.75rem; color: #78716c; text-transform: uppercase;">IASC Certified</div>
            <div style="font-size: 1rem; font-weight: 700; color: ${sc.iascCertified ? '#047857' : '#78716c'};">${sc.iascCertified ? 'Listed / Verified ✓' : 'Not Listed'}</div>
          </div>
        </div>

        <p style="font-size: 0.95rem; color: #44403c; line-height: 1.6; margin-bottom: 1.5rem;">
          <strong>Formulation Verdict:</strong> ${sc.verdict}
        </p>

        <div class="grid-cols-2" style="gap: 1rem; margin-bottom: 1.5rem;">
          <div style="background: #f0fdf4; border-radius: 0.5rem; padding: 1rem;">
            <div style="font-weight: 700; color: #166534; font-size: 0.85rem; margin-bottom: 0.5rem;">✓ Formulation Advantages</div>
            <ul style="font-size: 0.85rem; color: #166534; padding-left: 1.25rem;">
              ${sc.pros.map(p => `<li>${p}</li>`).join('')}
            </ul>
          </div>
          <div style="background: #fff1f2; border-radius: 0.5rem; padding: 1rem;">
            <div style="font-weight: 700; color: #9f1239; font-size: 0.85rem; margin-bottom: 0.5rem;">⚠ Potential Limitations</div>
            <ul style="font-size: 0.85rem; color: #9f1239; padding-left: 1.25rem;">
              ${sc.cons.map(c => `<li>${c}</li>`).join('')}
            </ul>
          </div>
        </div>

        ${sc.affiliateUrl && sc.affiliateUrl !== '#' ? `
          <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 1rem; border-top: 1px solid #e7e5e4; padding-top: 1rem;">
            <div style="font-size: 0.8rem; color: #78716c;">
              INCI ingredient &amp; certification desk audit &bull; Non-sponsored scoring &bull; As an Amazon Associate I earn from qualifying purchases.
            </div>
            <a href="${sc.affiliateUrl}" target="_blank" rel="sponsored nofollow noopener" style="display: inline-block; background: #064e3b; color: #ffffff; padding: 0.65rem 1.25rem; border-radius: 0.5rem; font-weight: 700; font-size: 0.875rem; text-decoration: none;">
              Check Verified Retail Availability &rarr;
            </a>
          </div>
        ` : ''}
      </div>
    `;
  }

  // FAQs Accordions
  const faqsHtml = article.faqs.map(faq => `
    <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 0.75rem; padding: 1.25rem; margin-bottom: 1rem;">
      <h3 style="font-size: 1.1rem; color: #064e3b; margin-bottom: 0.4rem;">${faq.question}</h3>
      <p style="font-size: 0.95rem; color: #44403c; line-height: 1.5; margin: 0;">${faq.answer}</p>
    </div>
  `).join('');

  // Scientific Citations list (defensively filtered to valid objects before rendering)
  const validCitations = article.scientificCitations.filter(Boolean);
  const citationsHtml = validCitations.map(c => `
    <li style="margin-bottom: 0.6rem; font-size: 0.875rem; color: #57534e;">
      <strong>${c.studyTitle}</strong>. <em>${c.journal}</em> (${c.year}). 
      <span style="display: inline-block; background: #e0f2fe; color: #0369a1; padding: 0.1rem 0.4rem; border-radius: 4px; font-size: 0.75rem; font-weight: 600;">${c.evidenceGrade}</span>
      ${c.pubmedId ? `<a href="https://pubmed.ncbi.nlm.nih.gov/${c.pubmedId}/" target="_blank" rel="noopener noreferrer" style="color: #047857; margin-left: 0.4rem;">[PubMed PMID: ${c.pubmedId}]</a>` : ''}
    </li>
  `).join('');

  // Related Spoke Articles (pad to at least 4 companion articles from the same pillar)
  const expandedSlugs = [...article.relatedSlugs];
  if (expandedSlugs.length < 4) {
    const pillarArticles = getArticlesByPillar(article.pillar);
    for (const candidate of pillarArticles) {
      if (candidate.slug !== article.slug && !expandedSlugs.includes(candidate.slug)) {
        expandedSlugs.push(candidate.slug);
        if (expandedSlugs.length >= 4) break;
      }
    }
  }

  // Find first related guide for mid-article callout box
  let midArticleCalloutHtml = '';
  if (article.relatedSlugs.length > 0) {
    const firstRel = getArticleBySlug(article.relatedSlugs[0]);
    if (firstRel) {
      midArticleCalloutHtml = `
        <div style="background: #f0fdf4; border-left: 4px solid #059669; padding: 1.15rem 1.25rem; margin: 2rem 0; border-radius: 0 0.75rem 0.75rem 0; box-shadow: 0 2px 4px rgba(0,0,0,0.02);">
          <div style="font-size: 0.75rem; font-weight: 700; text-transform: uppercase; color: #059669; letter-spacing: 0.05em; margin-bottom: 0.25rem;">${isEs ? 'Protocolo Complementario Recomendado' : 'Recommended Companion Protocol'}</div>
          <a href="/${firstRel.pillar}/${firstRel.slug}/" style="font-size: 1.05rem; font-weight: 700; color: #064e3b; text-decoration: none; display: block; margin-bottom: 0.25rem;">
            ${firstRel.title} &rarr;
          </a>
          <p style="font-size: 0.875rem; color: #57534e; margin: 0; line-height: 1.45;">${firstRel.metaDescription}</p>
        </div>
      `;
    }
  }

  const relatedHtml = expandedSlugs.map(slug => {
    const rel = getArticleBySlug(slug);
    if (!rel) return '';
    return `
      <a href="/${rel.pillar}/${rel.slug}/" class="card">
        <span class="badge-pill" style="font-size: 0.65rem; width: fit-content; margin-bottom: 0.4rem;">${rel.pillar}</span>
        <h3 style="font-size: 1rem; color: #064e3b; margin-bottom: 0.25rem;">${rel.title}</h3>
        <span style="font-size: 0.8rem; color: #047857; font-weight: 600; margin-top: auto;">${isEs ? 'Leer Guía &rarr;' : 'Read Guide &rarr;'}</span>
      </a>
    `;
  }).join('');

  const estimatedReadTime = computeReadTimeMinutes(article);

  return `
    <article class="article-container" style="padding: 2.5rem 1.25rem 5rem;">
      <!-- Semantic Accessible Breadcrumbs -->
      <nav aria-label="${isEs ? 'Ruta de navegación' : 'Breadcrumb'}" style="margin-bottom: 1.25rem;">
        <ol style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem; list-style: none; padding: 0; margin: 0; font-size: 0.85rem; color: #78716c;">
          <li><a href="${homeHref}" style="color: #047857;">${homeLabel}</a></li>
          <li aria-hidden="true">&rsaquo;</li>
          <li><a href="${hubHref}" style="color: #047857;">${hubLabel}</a></li>
          <li aria-hidden="true">&rsaquo;</li>
          <li aria-current="page" style="color: #44403c; font-weight: 600;">${article.title}</li>
        </ol>
      </nav>

      <!-- Badge & Title -->
      <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.75rem;">
        <span class="badge-pill">${article.pillar}</span>
        ${article.badge ? `<span style="font-size: 0.75rem; font-weight: 700; color: #0369a1; background: #e0f2fe; padding: 0.25rem 0.65rem; border-radius: 9999px;">${article.badge}</span>` : ''}
        <span style="font-size: 0.8rem; color: #78716c; margin-left: auto;">${estimatedReadTime} ${isEs ? 'min de lectura' : 'min read'}</span>
      </div>

      <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); color: #064e3b; line-height: 1.2; margin-bottom: 1.25rem;">
        ${article.title}
      </h1>

      <!-- Branded Botanical Protocol Visual Card -->
      <figure class="article-figure">
        <img
          src="/assets/cards/${article.slug}.svg"
          alt="${article.title.replace(/"/g, '&quot;')}"
          width="1200"
          height="630"
          loading="eager"
          decoding="async"
        />
      </figure>

      <!-- Top Publisher Byline -->
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.75rem; padding-bottom: 1.5rem; border-bottom: 1px solid #e7e5e4; margin-bottom: 1.75rem; font-size: 0.875rem; color: #57534e;">
        <div>
          ${isEs
            ? `Compilado por <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #064e3b; font-weight: 700; text-decoration: underline;">${EDITORIAL_PUBLISHER_ES_BYLINE}</a>`
            : isAudit
              ? `Compiled by <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #064e3b; font-weight: 700; text-decoration: underline;">${EDITORIAL_PUBLISHER_NAME}</a> &middot; INCI &amp; Certification Analysis`
              : `Compiled by <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #064e3b; font-weight: 700; text-decoration: underline;">${EDITORIAL_PUBLISHER_NAME}</a> (Non-Medical Publisher)`}
          &bull; ${isEs ? 'Publicado' : 'Published'} <time datetime="${article.publishedAt}">${formatDate(article.publishedAt, dateLocale)}</time>
          &bull; ${isEs ? 'Actualizado' : 'Updated'} <time datetime="${article.updatedAt}">${formatDate(article.updatedAt, dateLocale)}</time>
        </div>
      </div>

      <!-- Pillar Authority Hub Context -->
      <div style="margin-top: -0.75rem; margin-bottom: 1.5rem; font-size: 0.85rem; color: #065f46; background: #ecfdf5; padding: 0.5rem 0.85rem; border-radius: 0.5rem; border: 1px solid #a7f3d0; display: inline-flex; align-items: center; gap: 0.4rem;">
        <span>🌿 ${isEs ? 'Centro Principal:' : 'Master Hub:'}</span>
        <span>${isEs ? `Parte de nuestra <a href="${hubHref}" style="color: #047857; font-weight: 700; text-decoration: underline;">Guía de Sábila en Español</a>` : `Part of our <a href="/${pillar.slug}/" style="color: #047857; font-weight: 700; text-decoration: underline;">${pillar.title} Guide</a>`}</span>
      </div>

      <!-- GEO / AI Direct Answer Box -->
      <div class="direct-answer-box">
        <div style="display: flex; align-items: center; gap: 0.4rem; font-size: 0.8rem; font-weight: 800; text-transform: uppercase; color: #059669; letter-spacing: 0.05em; margin-bottom: 0.4rem;">
          <span>⚡</span> <span>${isEs ? 'Respuesta Rápida y Hallazgo Clave' : 'Quick Answer & Key Finding'}</span>
        </div>
        <p style="font-size: 1.05rem; font-weight: 500; color: #064e3b; line-height: 1.6; margin: 0;">
          ${article.directAnswer}
        </p>
      </div>

      <!-- Table of Contents -->
      <div style="background: #fafaf9; border: 1px solid #e7e5e4; border-radius: 0.85rem; padding: 1.25rem 1.5rem; margin: 2rem 0;">
        <h2 style="font-size: 1.05rem; color: #064e3b; margin-bottom: 0.75rem;">${isEs ? 'Contenido de este Protocolo' : 'Contents in this Protocol'}</h2>
        <ol style="list-style-position: inside; padding: 0; margin: 0;">
          ${tocHtml}
        </ol>
      </div>

      <!-- Mid-Article Contextual Companion Guide -->
      ${midArticleCalloutHtml}

      <!-- Article Main Prose Content -->
      <div class="prose">
        ${article.htmlContent}
      </div>

      <!-- HowTo Procedural Steps -->
      ${howToHtml}

      <!-- Interactive Tool Embed (if applicable) -->
      ${toolEmbedHtml}

      <!-- Purity Scorecard (if applicable) -->
      ${scorecardHtml}

      <!-- Publisher Attribution Box (compact for guides/ES, minimal single-line for audits) -->
      ${isAudit
        ? `
        <div style="border-top: 1px solid #e7e5e4; border-bottom: 1px solid #e7e5e4; padding: 0.85rem 0; margin: 1.75rem 0; font-size: 0.84rem; color: #57534e; display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center;">
          <span>INCI &amp; Certification Analysis by <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #064e3b; font-weight: 700; text-decoration: underline;">${EDITORIAL_PUBLISHER_NAME}</a></span>
          <span aria-hidden="true">&bull;</span>
          <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #047857; font-weight: 600;">Editorial Standards &amp; Publisher Profile &rarr;</a>
          <span aria-hidden="true">&bull;</span>
          <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857;">${EDITORIAL_PUBLISHER_EMAIL}</a>
        </div>
      `
        : isEs
          ? `
        <div class="reviewer-card">
          <img src="/assets/logo-96.webp" alt="${EDITORIAL_PUBLISHER_ES_BYLINE}" class="reviewer-avatar" width="56" height="56" loading="lazy" decoding="async" />
          <div>
            <h3 style="font-size: 1.1rem; color: #064e3b; margin: 0 0 0.25rem;">
              <a href="${EDITORIAL_PUBLISHER_URL}" style="color: inherit; text-decoration: none;">${EDITORIAL_PUBLISHER_ES_BYLINE}</a>
            </h3>
            <p style="font-size: 0.82rem; color: #57534e; margin: 0 0 0.45rem; line-height: 1.45;">${EDITORIAL_PUBLISHER_ES_BIO}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.85rem; font-size: 0.8rem;">
              <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #047857; font-weight: 700;">Estándares Editoriales y Perfil &rarr;</a>
              <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857;">${EDITORIAL_PUBLISHER_EMAIL}</a>
            </div>
          </div>
        </div>
      `
          : `
        <div class="reviewer-card">
          <img src="/assets/logo-96.webp" alt="${EDITORIAL_PUBLISHER_NAME}" class="reviewer-avatar" width="56" height="56" loading="lazy" decoding="async" />
          <div>
            <h3 style="font-size: 1.12rem; color: #064e3b; margin: 0 0 0.15rem;">
              <a href="${EDITORIAL_PUBLISHER_URL}" style="color: inherit; text-decoration: none;">${EDITORIAL_PUBLISHER_NAME}</a>
            </h3>
            <div style="font-size: 0.83rem; font-weight: 600; color: #047857; margin-bottom: 0.35rem;">${EDITORIAL_PUBLISHER_ROLE}</div>
            <p style="font-size: 0.82rem; color: #57534e; margin: 0 0 0.45rem; line-height: 1.45;">${EDITORIAL_PUBLISHER_SHORT_BIO}</p>
            <div style="display: flex; flex-wrap: wrap; gap: 0.85rem; font-size: 0.8rem;">
              <a href="${EDITORIAL_PUBLISHER_URL}" style="color: #047857; font-weight: 700;">Editorial Standards &amp; Publisher Profile &rarr;</a>
              <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="color: #047857;">${EDITORIAL_PUBLISHER_EMAIL}</a>
            </div>
          </div>
        </div>
      `}

      <!-- FAQ Section -->
      ${article.faqs.length > 0 ? `
        <section id="${isEs ? 'preguntas-frecuentes' : 'faqs'}" style="margin-top: 3.5rem;">
          <h2 style="font-size: 1.65rem; color: #064e3b; margin-bottom: 1.25rem; border-bottom: 1px solid #e7e5e4; padding-bottom: 0.5rem;">
            ${isEs ? 'Preguntas Frecuentes' : 'Frequently Asked Questions'}
          </h2>
          ${faqsHtml}
        </section>
      ` : ''}

      <!-- Clinical Studies Footnote Citations -->
      ${validCitations.length > 0 ? `
        <section id="clinical-evidence" style="margin-top: 3rem; background: #fafaf9; border-top: 2px solid #059669; padding: 1.5rem; border-radius: 0 0 0.75rem 0.75rem;">
          <h2 style="font-size: 1.1rem; color: #064e3b; margin-bottom: 0.75rem;">${isEs ? 'Fuentes Científicas Revisadas por Pares' : 'Primary Peer-Reviewed Sources &amp; Literature'}</h2>
          <ol style="padding-left: 1.25rem; margin: 0;">
            ${citationsHtml}
          </ol>
        </section>
      ` : ''}

      <!-- Lateral Related Articles -->
      ${expandedSlugs.length > 0 ? `
        <section style="margin-top: 4rem; border-top: 1px solid #e7e5e4; padding-top: 2.5rem;">
          <h2 style="font-size: 1.35rem; color: #064e3b; margin-bottom: 1.25rem;">${isEs ? 'Guías Relacionadas en este Tema' : 'Related Guides in this Cluster'}</h2>
          <div class="grid-cols-2">
            ${relatedHtml}
          </div>
        </section>
      ` : ''}
    </article>
  `;
}
