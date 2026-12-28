// Theme toggle. The first paint is handled by the inline script in BaseLayout.
const COLORS = { dark: '#0a0a0a', light: '#ffffff' } as const;

function apply(theme: 'dark' | 'light', store: boolean) {
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', COLORS[theme]);
  for (const btn of document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]')) {
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
  }
  if (store) {
    try { localStorage.setItem('fde:theme', theme); } catch { /* the choice lasts for this page only */ }
  }
}

const current = (): 'dark' | 'light' => (document.documentElement.classList.contains('dark') ? 'dark' : 'light');

apply(current(), false);

document.addEventListener('click', (e) => {
  const btn = (e.target as Element | null)?.closest?.('[data-theme-toggle]');
  if (btn) apply(current() === 'dark' ? 'light' : 'dark', true);
});

window.addEventListener('storage', (e) => {
  if (e.key === 'fde:theme' && (e.newValue === 'dark' || e.newValue === 'light')) apply(e.newValue, false);
});
