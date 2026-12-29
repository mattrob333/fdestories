try {
  const els = document.querySelectorAll<HTMLTimeElement>('time[data-relative-time]');
  const now = Date.now();
  for (const el of els) {
    const dt = el.getAttribute('datetime');
    if (!dt) continue;
    const ms = new Date(dt).getTime();
    if (Number.isNaN(ms)) continue;
    const diffMin = Math.floor((now - ms) / 60000);
    if (diffMin < 0) continue;
    if (diffMin < 5) el.textContent = 'just now';
    else if (diffMin < 60) el.textContent = `${diffMin}m ago`;
    else if (diffMin < 1440) el.textContent = `${Math.floor(diffMin / 60)}h ago`;
    else if (diffMin < 20160) el.textContent = `${Math.floor(diffMin / 1440)}d ago`;
  }
} catch {
  /* Keep server-rendered date fallback on error. */
}
