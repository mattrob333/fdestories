// Saved, studied, and notes. Stored in this browser only; never sent anywhere.

export interface Mark { saved?: 1; studied?: 1; note?: string; at: number }
export type Marks = Record<string, Mark>;

export const MARKS_KEY = 'fde:v1:marks';
export const MARKS_EVENT = 'fde:marks';
export const NOTE_MAX = 4000;
const ID = /^[a-z0-9][a-z0-9_-]*$/;

export function storageAvailable(): boolean {
  try {
    const k = 'fde:test';
    localStorage.setItem(k, '1');
    localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

/** Anything malformed is ignored, entry by entry. */
export function sanitize(input: unknown): Marks {
  const out: Marks = {};
  if (!input || typeof input !== 'object' || Array.isArray(input)) return out;
  for (const [id, raw] of Object.entries(input as Record<string, unknown>)) {
    if (!ID.test(id) || !raw || typeof raw !== 'object') continue;
    const r = raw as Record<string, unknown>;
    const mark: Mark = { at: typeof r.at === 'number' && Number.isFinite(r.at) ? r.at : 0 };
    if (r.saved === 1) mark.saved = 1;
    if (r.studied === 1) mark.studied = 1;
    if (typeof r.note === 'string' && r.note) mark.note = r.note.slice(0, NOTE_MAX);
    if (mark.saved || mark.studied || mark.note) out[id] = mark;
  }
  return out;
}

export function readMarks(): Marks {
  try {
    const raw = localStorage.getItem(MARKS_KEY);
    return raw ? sanitize(JSON.parse(raw)) : {};
  } catch {
    return {};
  }
}

function writeMarks(marks: Marks): boolean {
  try {
    localStorage.setItem(MARKS_KEY, JSON.stringify(marks));
    window.dispatchEvent(new CustomEvent(MARKS_EVENT));
    return true;
  } catch {
    return false;
  }
}

/** Reads fresh, so a change made in another tab is not overwritten. */
export function updateMark(id: string, change: (mark: Mark) => Mark): Marks {
  const marks = readMarks();
  const next = change({ ...(marks[id] ?? { at: 0 }) });
  next.at = Date.now();
  if (next.note) next.note = next.note.slice(0, NOTE_MAX);
  else delete next.note;
  if (next.saved || next.studied || next.note) marks[id] = next;
  else delete marks[id];
  writeMarks(marks);
  return marks;
}

export function toggleMark(id: string, key: 'saved' | 'studied'): Marks {
  return updateMark(id, (m) => {
    if (m[key]) delete m[key];
    else m[key] = 1;
    return m;
  });
}

export const setNote = (id: string, note: string): Marks => updateMark(id, (m) => ({ ...m, note }));

/** Calls back on a change in this tab or another one. Returns an unsubscribe function. */
export function onMarksChange(fn: (marks: Marks) => void): () => void {
  const local = () => fn(readMarks());
  const remote = (e: StorageEvent) => { if (e.key === MARKS_KEY || e.key === null) fn(readMarks()); };
  window.addEventListener(MARKS_EVENT, local);
  window.addEventListener('storage', remote);
  return () => {
    window.removeEventListener(MARKS_EVENT, local);
    window.removeEventListener('storage', remote);
  };
}
