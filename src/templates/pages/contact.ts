import {
  EDITORIAL_PUBLISHER_EMAIL,
  EDITORIAL_PUBLISHER_NAME,
  EDITORIAL_PUBLISHER_ROLE,
  EDITORIAL_PUBLISHER_URL,
} from '../../data/authors';

export function renderContactPage(): string {
  return `
    <div style="background: linear-gradient(180deg, #ecfdf5 0%, #fafaf9 100%); padding: 3.5rem 0 2.5rem; border-bottom: 1px solid #e7e5e4;">
      <div class="container" style="max-width: 820px;">
        <nav aria-label="Breadcrumb" style="margin-bottom: 1.25rem;">
          <ol style="display: flex; flex-wrap: wrap; align-items: center; gap: 0.35rem; list-style: none; padding: 0; margin: 0; font-size: 0.85rem; color: #78716c;">
            <li><a href="/" style="color: #047857;">Home</a></li>
            <li aria-hidden="true">&rsaquo;</li>
            <li aria-current="page" style="color: #44403c; font-weight: 600;">Contact</li>
          </ol>
        </nav>

        <span class="badge-pill" style="margin-bottom: 0.75rem;">Direct Communications</span>
        <h1 style="font-size: clamp(2rem, 4vw, 2.75rem); color: #064e3b; margin-bottom: 0.75rem;">
          Contact ${EDITORIAL_PUBLISHER_NAME}
        </h1>
        <p style="font-size: 1.15rem; color: #44403c; line-height: 1.6;">
          Have a source citation correction, INCI label update, or press inquiry? Send a message directly and our editorial desk typically replies within 1 to 2 business days.
        </p>
      </div>
    </div>

    <div class="article-container" style="padding: 3.5rem 1.25rem 5rem;">
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 1.5rem; margin-bottom: 3rem;">
        <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 1rem; padding: 1.5rem;">
          <h2 style="font-size: 1.2rem; color: #064e3b; margin-bottom: 0.5rem;">Editorial &amp; Corrections</h2>
          <p style="font-size: 0.9rem; color: #57534e; line-height: 1.5; margin-bottom: 1rem;">
            For PubMed/NTP source corrections, updated product INCI statements, or factual feedback on educational guides.
          </p>
          <a href="mailto:${EDITORIAL_PUBLISHER_EMAIL}" style="font-weight: 700; color: #047857;">${EDITORIAL_PUBLISHER_EMAIL}</a>
        </div>

        <div style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 1rem; padding: 1.5rem;">
          <h2 style="font-size: 1.2rem; color: #064e3b; margin-bottom: 0.5rem;">Publisher Profile &amp; Standards</h2>
          <p style="font-size: 0.9rem; color: #57534e; line-height: 1.5; margin-bottom: 0.65rem;">
            ${EDITORIAL_PUBLISHER_ROLE}
          </p>
          <a href="${EDITORIAL_PUBLISHER_URL}" style="font-weight: 700; color: #047857;">Editorial Standards &amp; Publisher Profile &rarr;</a>
        </div>
      </div>

      <section style="background: #ffffff; border: 1px solid #e7e5e4; border-radius: 1.25rem; padding: 2rem; margin-bottom: 3rem; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);">
        <h2 style="font-size: 1.5rem; color: #064e3b; margin-bottom: 1.25rem;">
          Send an Inquiry to Our Editors
        </h2>

        <form id="contact-form" action="/api/contact" method="POST" style="display: flex; flex-direction: column; gap: 1.25rem;">
          <div>
            <label for="name" style="display: block; font-size: 0.9rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem;">Full Name</label>
            <input type="text" id="name" name="name" required style="width: 100%; box-sizing: border-box; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;" />
          </div>

          <div>
            <label for="email" style="display: block; font-size: 0.9rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem;">Email Address</label>
            <input type="email" id="email" name="email" required style="width: 100%; box-sizing: border-box; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;" />
          </div>

          <div>
            <label for="subject" style="display: block; font-size: 0.9rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem;">Subject / Page URL</label>
            <input type="text" id="subject" name="subject" required style="width: 100%; box-sizing: border-box; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem;" />
          </div>

          <div>
            <label for="message" style="display: block; font-size: 0.9rem; font-weight: 600; color: #374151; margin-bottom: 0.4rem;">Message or Source Details</label>
            <textarea id="message" name="message" rows="5" required style="width: 100%; box-sizing: border-box; padding: 0.75rem 1rem; border: 1px solid #d1d5db; border-radius: 0.5rem; font-size: 1rem; font-family: inherit;"></textarea>
          </div>

          <div id="contact-status" role="status" aria-live="polite" style="display: none; padding: 0.9rem 1rem; border-radius: 0.65rem; font-size: 0.95rem; font-weight: 600;"></div>

          <button id="contact-submit" type="submit" style="background: #064e3b; color: #ffffff; padding: 0.85rem 1.75rem; border: none; border-radius: 9999px; font-weight: 700; font-size: 1rem; cursor: pointer; align-self: flex-start; transition: background 0.15s ease;">
            Transmit Editorial Inquiry &rarr;
          </button>
        </form>
        <script>
          (function () {
            var form = document.getElementById('contact-form');
            var statusEl = document.getElementById('contact-status');
            var submitBtn = document.getElementById('contact-submit');
            if (!form || !statusEl || !submitBtn) return;

            form.addEventListener('submit', function (e) {
              e.preventDefault();
              submitBtn.disabled = true;
              submitBtn.textContent = 'Sending Inquiry...';
              statusEl.style.display = 'none';

              var payload = {
                name: (document.getElementById('name') || {}).value || '',
                email: (document.getElementById('email') || {}).value || '',
                subject: (document.getElementById('subject') || {}).value || '',
                message: (document.getElementById('message') || {}).value || ''
              };

              fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(payload)
              })
                .then(function (res) { return res.json().then(function (data) { return { ok: res.ok, data: data }; }); })
                .then(function (result) {
                  statusEl.style.display = 'block';
                  if (result.ok && result.data.success) {
                    statusEl.style.background = '#ecfdf5';
                    statusEl.style.border = '1px solid #a7f3d0';
                    statusEl.style.color = '#065f46';
                    statusEl.textContent = result.data.message || 'Inquiry received. Thank you.';
                    form.reset();
                  } else {
                    statusEl.style.background = '#fef2f2';
                    statusEl.style.border = '1px solid #fecaca';
                    statusEl.style.color = '#991b1b';
                    statusEl.textContent = result.data.error || 'Please verify all fields and try again.';
                  }
                })
                .catch(function () {
                  statusEl.style.display = 'block';
                  statusEl.style.background = '#fef2f2';
                  statusEl.style.border = '1px solid #fecaca';
                  statusEl.style.color = '#991b1b';
                  statusEl.textContent = 'Network error. You can also email ${EDITORIAL_PUBLISHER_EMAIL} directly.';
                })
                .finally(function () {
                  submitBtn.disabled = false;
                  submitBtn.innerHTML = 'Transmit Editorial Inquiry &rarr;';
                });
            });
          })();
        </script>
      </section>

      <section style="background: #f5f5f4; border: 1px solid #e7e5e4; border-radius: 0.85rem; padding: 1.35rem 1.5rem; font-size: 0.92rem; color: #44403c; line-height: 1.55;">
        <strong>Non-Medical Notice:</strong> ${EDITORIAL_PUBLISHER_NAME} cannot answer personal medical questions, diagnose skin or digestive symptoms, or provide individualized dosing advice. For health concerns, consult a licensed healthcare provider.
      </section>
    </div>
  `;
}
