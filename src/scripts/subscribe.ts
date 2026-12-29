for (const form of document.querySelectorAll<HTMLFormElement>('[data-subscribe-form]')) {
  const endpoint = form.dataset.endpoint;
  if (!endpoint) continue;
  const status = form.querySelector<HTMLElement>('[data-subscribe-status]');
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    if (String(data.get('website') ?? '').trim()) return;
    const email = String(data.get('email') ?? '').trim();
    if (!email) return;
    const lists = data.getAll('lists').map(String);
    if (lists.length === 0) lists.push('weekly-brief');

    if (button) button.disabled = true;
    if (status) status.textContent = 'Subscribing…';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          email,
          lists,
          source: `fdestories:${form.dataset.context ?? 'site'}`,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      if (status) status.textContent = 'You are subscribed. Watch your inbox for the next issue.';
    } catch {
      if (status) status.textContent = 'Subscription failed right now. Please try again or use /feed.xml.';
    } finally {
      if (button) button.disabled = false;
    }
  });
}
