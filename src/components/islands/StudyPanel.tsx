import { Bookmark, CircleCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { NOTE_MAX, onMarksChange, readMarks, setNote, storageAvailable, toggleMark, type Mark } from '../../lib/marks';

interface StudyPanelProps { storyId: string }

/** Save, mark as studied, and keep a note. Everything stays in this browser. */
export default function StudyPanel({ storyId }: StudyPanelProps) {
  const [available, setAvailable] = useState(false);
  const [mark, setMark] = useState<Mark | undefined>();
  const [note, setNoteText] = useState('');
  const [saved, setSaved] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const dirty = useRef(false);

  useEffect(() => {
    if (!storageAvailable()) return;
    setAvailable(true);
    const sync = () => {
      const m = readMarks()[storyId];
      setMark(m);
      if (!dirty.current) setNoteText(m?.note ?? '');
    };
    sync();
    const off = onMarksChange(sync);
    return () => {
      off();
      window.clearTimeout(timer.current);
    };
  }, [storyId]);

  if (!available) return null;

  const onNote = (value: string) => {
    const text = value.slice(0, NOTE_MAX);
    setNoteText(text);
    setSaved(false);
    dirty.current = true;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setNote(storyId, text);
      dirty.current = false;
      setSaved(true);
    }, 400);
  };

  return (
    <section className="rail-panel" aria-labelledby="notes-title">
      <h2 id="notes-title" className="rail-title">Your notes</h2>
      <div className="stack-8" style={{ marginTop: 12 }}>
        <button
          type="button"
          className="btn btn-block study-btn is-saved"
          aria-pressed={!!mark?.saved}
          onClick={() => toggleMark(storyId, 'saved')}
        >
          <Bookmark aria-hidden="true" fill={mark?.saved ? 'currentColor' : 'none'} />
          {mark?.saved ? 'Saved' : 'Save'}
        </button>
        <button
          type="button"
          className="btn btn-block study-btn is-studied"
          aria-pressed={!!mark?.studied}
          onClick={() => toggleMark(storyId, 'studied')}
        >
          <CircleCheck aria-hidden="true" />
          {mark?.studied ? 'Studied' : 'Mark as studied'}
        </button>
        <details className="more" open={!!mark?.note || undefined}>
          <summary>{mark?.note ? 'Your note' : 'Add a note'}</summary>
          <label className="sr-only" htmlFor="story-note">Note on this story</label>
          <textarea
            id="story-note"
            className="notes-area"
            value={note}
            maxLength={NOTE_MAX}
            onChange={(e) => onNote(e.target.value)}
          />
          <p className="small muted nums" aria-live="polite">
            {note.length.toLocaleString('en-US')} of {NOTE_MAX.toLocaleString('en-US')} characters{saved ? '. Saved.' : ''}
          </p>
        </details>
      </div>
      <p className="small muted" style={{ marginTop: 12 }}>Stored only in this browser.</p>
    </section>
  );
}
