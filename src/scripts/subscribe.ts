import { trackEvent } from '../lib/analytics';

for (const form of document.querySelectorAll<HTMLFormElement>('[data-subscribe-form]')) {
  const endpoint = form.dataset.endpoint;
  if (!endpoint) continue;
  const status = form.querySelector<HTMLElement>('[data-subscribe-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');
  const originalLabel = button?.textContent?.trim() || 'Subscribe';

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const website = String(data.get('website') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    if (!email) return;

    const offer = form.dataset.offer || 'starter-kit';
    const rawLists = (form.dataset.lists || 'weekly-brief,starter-kit')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    if (button) {
      button.disabled = true;
      button.textContent = 'Sending…';
    }
    if (status) {
      status.hidden = false;
      status.textContent = 'Sending…';
    }

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          website,
          offer,
          lists: rawLists,
          source: `fdestories:${form.dataset.context ?? 'site'}`,
        }),
      });
      const json = (await res.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
      if (!res.ok) {
        if (status) {
          status.hidden = false;
          status.textContent = json?.message || 'Could not subscribe right now. Please try again or use /feed.xml.';
        }
        return;
      }
      form.reset();
      trackEvent('email_signup', { offer, context: form.dataset.context ?? 'site' });
      if (status) {
        status.hidden = false;
        status.textContent = json?.message || 'Sent! Check your inbox for the FDE Starter Kit.';
      }
    } catch {
      if (status) {
        status.hidden = false;
        status.textContent = 'Subscription failed right now. Please try again or use /feed.xml.';
      }
    } finally {
      if (button) {
        button.disabled = false;
        button.textContent = originalLabel;
      }
    }
  });
}
