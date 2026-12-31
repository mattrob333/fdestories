// <button data-copy="text"> copies a literal.
// <button data-copy-url="/stories/x.md"> copies a fetched file.
import { trackEvent } from '../lib/analytics';

let live: HTMLElement | null = null;
function announce(message: string) {
  if (!live) {
    live = document.createElement('div');
    live.className = 'sr-only';
    live.setAttribute('aria-live', 'polite');
    live.setAttribute('role', 'status');
    document.body.append(live);
  }
  live.textContent = '';
  window.setTimeout(() => { if (live) live.textContent = message; }, 30);
}

const labelOf = (btn: HTMLElement) => btn.querySelector<HTMLElement>('[data-copy-label]') ?? btn;
const timers = new WeakMap<HTMLElement, number>();

function succeed(btn: HTMLElement) {
  const label = labelOf(btn);
  const original = btn.dataset.copyOriginal ?? (btn.dataset.copyOriginal = label.textContent ?? 'Copy');
  label.textContent = 'Copied';
  announce('Copied');
  trackEvent('copy_action', {
    kind: btn.dataset.copyUrl ? 'file' : btn.dataset.copyHref !== undefined ? 'link' : 'text',
  });
  const { receiptFormat, storyId, tier } = btn.dataset;
  if (storyId && (receiptFormat === 'pr' || receiptFormat === 'text')) {
    trackEvent('story_receipt_copied', { story_id: storyId, format: receiptFormat, tier: tier ?? 'unrated' });
  }
  window.clearTimeout(timers.get(btn));
  timers.set(btn, window.setTimeout(() => { label.textContent = original; }, 2000));
}

function fail(btn: HTMLElement, url?: string) {
  announce('Copy failed.');
  if (!url) {
    const label = labelOf(btn);
    const original = btn.dataset.copyOriginal ?? (btn.dataset.copyOriginal = label.textContent ?? 'Copy');
    label.textContent = 'Copy failed';
    window.clearTimeout(timers.get(btn));
    timers.set(btn, window.setTimeout(() => { label.textContent = original; }, 2000));
    return;
  }
  const link = document.createElement('a');
  link.href = url;
  link.className = 'link small';
  link.textContent = 'Copy failed. Open the file instead.';
  btn.replaceWith(link);
  link.focus();
}

async function fetchText(url: string): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(String(res.status));
  return res.text();
}

async function copyUrl(btn: HTMLElement, url: string) {
  // Safari rejects a clipboard write that happens after an awaited fetch, so the
  // promise itself goes into the ClipboardItem while the click is still "active".
  const prefix = btn.dataset.copyPrefix;
  const text = fetchText(url).then((body) => (prefix ? `${prefix}\n\n${body}` : body));
  text.catch(() => {});
  try {
    if (typeof ClipboardItem !== 'undefined' && navigator.clipboard?.write) {
      const blob = text.then((t) => new Blob([t], { type: 'text/plain' }));
      await navigator.clipboard.write([new ClipboardItem({ 'text/plain': blob })]);
    } else {
      await navigator.clipboard.writeText(await text);
    }
    succeed(btn);
  } catch {
    try {
      await navigator.clipboard.writeText(await text);
      succeed(btn);
    } catch {
      fail(btn, url);
    }
  }
}

document.addEventListener('click', (e) => {
  const btn = (e.target as Element | null)?.closest?.<HTMLElement>('[data-copy], [data-copy-url], [data-copy-href]');
  if (!btn) return;
  if (btn.dataset.copyUrl) {
    void copyUrl(btn, btn.dataset.copyUrl);
    return;
  }
  // data-copy-href copies the current page address, or an absolute form of the given path.
  const text = btn.dataset.copyHref !== undefined
    ? new URL(btn.dataset.copyHref || location.href, location.href).toString()
    : btn.dataset.copy ?? '';
  if (!navigator.clipboard?.writeText) { fail(btn); return; }
  navigator.clipboard.writeText(text).then(() => succeed(btn), () => fail(btn));
});
