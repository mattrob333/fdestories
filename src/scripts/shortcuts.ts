// Single-key shortcuts, the footer switch that turns them off, and the header menu.
const KEY = 'fde:shortcuts';

function enabled(): boolean {
  try { return localStorage.getItem(KEY) !== 'off'; } catch { return true; }
}

const toggle = document.querySelector<HTMLInputElement>('[data-shortcuts-toggle]');
if (toggle) {
  toggle.checked = enabled();
  toggle.addEventListener('change', () => {
    try {
      if (toggle.checked) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, 'off');
    } catch { /* storage is unavailable: the switch works for this page view only */ }
    toggle.dataset.off = toggle.checked ? '' : '1';
  });
}

const isOn = () => (toggle ? toggle.checked : enabled());

function inEditable(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return el.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el.tagName);
}

const searchField = () => document.querySelector<HTMLInputElement>('[data-explorer-search]');

function focusSearch() {
  const field = searchField();
  if (field) {
    field.focus();
    field.select();
    field.scrollIntoView({ block: 'center' });
  } else {
    location.href = '/?focus=search#explorer';
  }
}

function moveRow(step: 1 | -1) {
  const list = document.querySelector<HTMLElement>('#explorer [data-story-list]');
  if (!list) return;
  const active = document.activeElement;
  if (active && active !== document.body && !list.contains(active)) return;
  const rows = [...list.querySelectorAll<HTMLAnchorElement>('[data-row-link]')];
  if (!rows.length) return;
  const at = rows.indexOf(active as HTMLAnchorElement);
  const next = rows[at === -1 ? (step === 1 ? 0 : rows.length - 1) : Math.min(rows.length - 1, Math.max(0, at + step))];
  next?.focus();
  next?.scrollIntoView({ block: 'nearest' });
}

document.addEventListener('keydown', (e) => {
  if (e.defaultPrevented || e.isComposing || e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === 'Escape') {
    // Native dialogs close themselves. Header menus are <details>, so close all open ones.
    const openMenus = [...document.querySelectorAll<HTMLDetailsElement>('details[data-menu][open]')];
    if (openMenus.length) {
      for (const menu of openMenus) menu.open = false;
      openMenus[0]?.querySelector('summary')?.focus();
    }
    return;
  }
  if (!isOn() || inEditable(e.target)) return;
  if (document.querySelector('dialog[open]')) return;

  if (e.key === '/') {
    e.preventDefault();
    focusSearch();
  } else if (e.key === 'j' || e.key === 'J') {
    moveRow(1);
  } else if (e.key === 'k' || e.key === 'K') {
    moveRow(-1);
  }
});

// The header menu closes when focus or a click leaves it.
for (const menu of document.querySelectorAll<HTMLDetailsElement>('details[data-menu]')) {
  document.addEventListener('click', (e) => {
    if (menu.open && !menu.contains(e.target as Node)) menu.open = false;
  });
  menu.addEventListener('click', (e) => {
    if (menu.open && (e.target as Element | null)?.closest?.('a')) menu.open = false;
  });
  menu.addEventListener('focusout', (e) => {
    if (menu.open && e.relatedTarget instanceof Node && !menu.contains(e.relatedTarget)) menu.open = false;
  });
}

// On the home page the header search link focuses the field instead of reloading.
document.addEventListener('click', (e) => {
  const link = (e.target as Element | null)?.closest?.('[data-search-link]');
  if (link && searchField()) {
    e.preventDefault();
    focusSearch();
  }
});
