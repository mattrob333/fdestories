import { X } from 'lucide-react';
import { useEffect, useId, useRef, useState } from 'react';
import type { ExplorerClient } from '../../lib/explorer-client';
import { exportView, toCsv, type View } from '../../lib/explorer-export';
import type { ExplorerState, FacetOption } from '../../lib/filter';
import { storyCount } from './ExplorerFacets';

interface Props {
  client: ExplorerClient | null;
  state: ExplorerState;
  count: number;
  platforms: FacetOption[];
  pending: boolean;
}

export default function ExplorerExport({ client, state, count, platforms, pending }: Props) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const request = useRef<AbortController | null>(null);
  const [view, setView] = useState<View | null>(null);
  const [failed, setFailed] = useState(false);
  const [format, setFormat] = useState<'csv' | 'json'>('csv');

  // A new query unmounts this dialog. Never offer a file for the previous view.
  useEffect(() => () => request.current?.abort(), []);

  async function prepare() {
    if (!client || pending || !count) return;
    request.current?.abort();
    const controller = new AbortController();
    request.current = controller;
    setView(null);
    setFailed(false);
    if (!dialog.current?.open) dialog.current?.showModal();
    try {
      const response = await fetch('/data/explorer-export.json', { signal: controller.signal });
      if (!response.ok) throw new Error('Rights unavailable');
      const file: unknown = await response.json();
      if (controller.signal.aborted) return;
      const stories = await client.export();
      if (controller.signal.aborted) return;
      if (stories.length !== count) throw new Error('View has changed');
      setView(exportView(stories, state, file, new Set(platforms.map(p => p.slug))));
    } catch {
      if (!controller.signal.aborted) setFailed(true);
    }
  }

  function download() {
    if (!view || pending || !dialog.current?.open) return;
    const csv = format === 'csv';
    const blob = new Blob([csv ? toCsv(view) : JSON.stringify(view, null, 2)], {
      type: csv ? 'text/csv;charset=utf-8' : 'application/json;charset=utf-8',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `fdestories-view-${new Date().toISOString().slice(0, 10)}-${view.count}.${format}`;
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    dialog.current.close();
  }

  return <>
    <button type="button" className="btn-text" data-xp-export-open aria-haspopup="dialog"
      disabled={pending || !client || !count} onClick={prepare}>Export view</button>
    <dialog ref={dialog} className="xp-export" aria-labelledby={id}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}
      onClose={e => {
        if (e.currentTarget.open) return;
        request.current?.abort();
        setView(null);
        setFailed(false);
      }}>
      <div className="xp-export-body">
        <div className="xp-export-head">
          <h2 id={id} className="h3">Export {storyCount(count)}</h2>
          <button type="button" className="icon-btn" aria-label="Close export" onClick={() => dialog.current?.close()}>
            <X aria-hidden="true" />
          </button>
        </div>
        <p>All matches and grouped reports appear in the current sort order. The file contains links and labels only.</p>
        <fieldset>
          <legend>File format</legend>
          {(['csv', 'json'] as const).map(f => (
            <label className="option" key={f}>
              <input type="radio" name={`format-${id}`} value={f} checked={format === f} onChange={() => setFormat(f)} />
              {f === 'csv' ? 'CSV for spreadsheets' : 'JSON with view details'}
            </label>
          ))}
        </fieldset>
        <div role="status" className="xp-export-notice">
          {failed ? <p>Couldn’t verify usage rights for this view. No file was downloaded.</p>
            : view ? <p data-xp-rights>{view.rights_notice}</p> : <p>Checking usage rights…</p>}
        </div>
        <div className="xp-export-foot">
          <button type="button" className="btn-text" onClick={() => dialog.current?.close()}>Cancel</button>
          {failed ? <button type="button" className="btn btn-solid" onClick={prepare}>Try again</button>
            : <button type="button" className="btn btn-solid" data-xp-download disabled={!view || pending}
              onClick={download}>Download {format.toUpperCase()}</button>}
        </div>
      </div>
    </dialog>
  </>;
}
