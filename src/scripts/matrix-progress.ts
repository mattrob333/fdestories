import { onMarksChange, readMarks, type Marks } from '../lib/marks';

interface ExplorerStoryLite {
  id: string;
  tier: number;
  source: string;
  industries: string[];
  problems: string[];
  software: string[];
  phases: string[];
}

const tierSlug = (t: number) => (t >= 1 && t <= 5 ? `t${t}` : 'unrated');

function initMatrix() {
  const root = document.querySelector<HTMLElement>('[data-matrix-root]');
  if (!root) return;

  const total = Number(root.dataset.total || '0');
  const dataUrl = root.dataset.explorerUrl || '/data/explorer.json';
  const studiedValEl = document.getElementById('matrix-studied-value');
  const savedNoteEl = document.getElementById('matrix-saved-note');
  const modeBtns = Array.from(root.querySelectorAll<HTMLButtonElement>('[data-matrix-mode]'));
  const rows = Array.from(root.querySelectorAll<HTMLElement>('[data-facet][data-slug]'));
  const legendOverlayLabel = document.getElementById('matrix-legend-overlay');

  let stories: ExplorerStoryLite[] | null = null;
  let loading: Promise<ExplorerStoryLite[] | null> | null = null;
  let currentMode: 'strong' | 'studied' = 'strong';

  const loadStories = () => {
    if (stories) return Promise.resolve(stories);
    if (!loading) {
      loading = fetch(dataUrl)
        .then((res) => (res.ok ? res.json() : null))
        .then((data: { stories?: ExplorerStoryLite[] } | null) => {
          stories = Array.isArray(data?.stories) ? data.stories : [];
          return stories;
        })
        .catch(() => null);
    }
    return loading;
  };

  function updateKpis(marks: Marks) {
    let studiedCount = 0;
    let savedCount = 0;
    for (const m of Object.values(marks)) {
      if (m.studied) studiedCount += 1;
      if (m.saved) savedCount += 1;
    }
    if (studiedValEl) {
      studiedValEl.textContent = `${studiedCount.toLocaleString('en-US')} / ${total.toLocaleString('en-US')}`;
    }
    if (savedNoteEl) {
      const pct = total > 0 ? Math.round((studiedCount / total) * 100) : 0;
      savedNoteEl.textContent = `${pct}% · ${savedCount.toLocaleString('en-US')} saved in this browser`;
    }
    return studiedCount;
  }

  function applyBars(marks: Marks) {
    if (currentMode === 'strong' || !stories) {
      root!.dataset.mode = 'strong';
      if (legendOverlayLabel) legendOverlayLabel.textContent = 'Strong evidence (T1–T2)';
      for (const row of rows) {
        const bar = row.querySelector<HTMLElement>('.matrix-bar-overlay');
        const sub = row.querySelector<HTMLElement>('.matrix-sub');
        const pct = row.dataset.strongPct || '0';
        if (bar) bar.style.setProperty('--fill-pct', `${pct}%`);
        if (sub && row.dataset.strongText) sub.textContent = row.dataset.strongText;
      }
      return;
    }

    root!.dataset.mode = 'studied';
    if (legendOverlayLabel) legendOverlayLabel.textContent = 'Studied in this browser';
    const counts = new Map<string, number>();
    const bump = (facet: string, slug: string) => {
      const k = `${facet}:${slug}`;
      counts.set(k, (counts.get(k) ?? 0) + 1);
    };
    for (const s of stories) {
      if (!marks[s.id]?.studied) continue;
      for (const v of new Set(s.problems)) bump('problem', v);
      for (const v of new Set(s.industries)) bump('industry', v);
      for (const v of new Set(s.software)) bump('software', v);
      for (const v of new Set(s.phases)) bump('phase', v);
      bump('source', s.source);
      bump('tier', tierSlug(s.tier));
    }
    for (const row of rows) {
      const facet = row.dataset.facet || '';
      const slug = row.dataset.slug || '';
      const maxVal = Number(row.dataset.max || '1') || 1;
      const rowCount = Number(row.dataset.count || '0');
      const done = counts.get(`${facet}:${slug}`) ?? 0;
      const pct = Math.min(100, Math.round((done / maxVal) * 100));
      const bar = row.querySelector<HTMLElement>('.matrix-bar-overlay');
      const sub = row.querySelector<HTMLElement>('.matrix-sub');
      if (bar) bar.style.setProperty('--fill-pct', `${pct}%`);
      if (sub) sub.textContent = `${done} / ${rowCount} studied`;
    }
  }

  for (const btn of modeBtns) {
    btn.addEventListener('click', async () => {
      const mode = btn.dataset.matrixMode === 'studied' ? 'studied' : 'strong';
      currentMode = mode;
      for (const b of modeBtns) {
        b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
      }
      if (mode === 'studied' && !stories) {
        await loadStories();
      }
      applyBars(readMarks());
    });
  }

  const sync = async (marks: Marks) => {
    const studiedCount = updateKpis(marks);
    if (currentMode === 'studied' && !stories && studiedCount > 0) {
      await loadStories();
    }
    applyBars(marks);
  };

  void sync(readMarks());
  onMarksChange((marks) => {
    void sync(marks);
  });
}

initMatrix();
