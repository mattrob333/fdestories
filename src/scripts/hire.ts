import { trackEvent } from '../lib/analytics';

for (const form of document.querySelectorAll<HTMLFormElement>('[data-hire-form]')) {
  const endpoint = form.dataset.endpoint;
  if (!endpoint) continue;
  const status = form.querySelector<HTMLElement>('[data-hire-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const originalLabel = button?.textContent?.trim() || 'Send inquiry';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const email = String(data.get('email') ?? '').trim();
    const company = String(data.get('company') ?? '').trim();
    const roleUrl = String(data.get('roleUrl') ?? '').trim();
    const inquiryNote = String(data.get('inquiryNote') ?? '').trim();
    const offer = String(data.get('offer') ?? 'employer-featured').trim();
    const website = String(data.get('website') ?? '').trim();
    if (!email) return;

    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    if (status) {
      status.hidden = false;
      status.textContent = 'Sending inquiry…';
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          website,
          offer,
          lists: ['weekly-brief'],
          source: 'fdestories:hire',
          payload: {
            company,
            roleUrl,
            inquiryNote,
          },
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok) {
        if (status) {
          status.hidden = false;
          status.textContent = json?.message || 'Could not send your inquiry right now. Please try again.';
        }
        return;
      }
      form.reset();
      trackEvent('email_signup', { offer, context: 'hire' });
      if (status) {
        status.hidden = false;
        status.textContent = json?.message || 'Received. Matt will follow up by email with fit details and next steps.';
      }
    } catch {
      if (status) {
        status.hidden = false;
        status.textContent = 'Network error. Please try again shortly.';
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalLabel;
      }
    }
  });
}
