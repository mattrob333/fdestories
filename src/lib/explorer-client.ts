import type { Init, Input, Output, Result, processor } from './explorer-engine';
import type { ExplorerState, ExplorerStory } from './filter';

interface Listeners {
  engine: (kind: 'inline' | 'worker') => void;
  result: (result: Result) => void;
  error: () => void;
}

export function createExplorerClient(init: Init, listeners: Listeners) {
  let worker: Worker | undefined;
  let inline: ReturnType<typeof processor> | undefined;
  let fallingBack = false;
  let booted = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let stopped = false;
  let seq = 0;
  let latest: Extract<Input, { type: 'query' }> | undefined;
  let wantsBodies = false;
  let pending: { resolve: (stories: ExplorerStory[]) => void; reject: (error: Error) => void } | undefined;
  const abort = new AbortController();

  function cancelExport() {
    pending?.reject(new Error('Could not export this view'));
    pending = undefined;
  }

  function send(message: Input) {
    if (stopped) return;
    if (inline) inline.receive(message);
    else if (worker && booted) worker.postMessage(message);
  }

  function replay() {
    send(init);
    if (wantsBodies) send({ type: 'bodies' });
    if (latest) send(latest);
  }

  function receive(message: Output) {
    if (stopped) return;
    if (message.type === 'boot') {
      if (booted) return;
      booted = true;
      clearTimeout(timer);
      replay();
      return;
    }
    if (message.type === 'ready' || (message.seq !== undefined && message.seq !== seq)) return;
    if (message.type === 'result') listeners.result(message);
    else if (message.type === 'export') {
      pending?.resolve(message.stories);
      pending = undefined;
    } else if (message.stage === 'export') cancelExport();
    else listeners.error(); // Invalid data is not a transport failure.
  }

  function endWorker() {
    clearTimeout(timer);
    if (worker) {
      worker.onerror = worker.onmessage = null;
      worker.terminate();
      worker = undefined;
    }
  }

  async function fallback() {
    if (stopped || fallingBack) return;
    fallingBack = true;
    endWorker();
    cancelExport();
    listeners.engine('inline');
    try {
      const { processor } = await import('./explorer-engine');
      if (stopped) return;
      inline = processor(receive, async url => {
        const response = await fetch(url, { signal: abort.signal });
        if (!response.ok) throw new Error(String(response.status));
        return response.json();
      });
      replay();
    } catch {
      if (!stopped) listeners.error();
    }
  }

  try {
    worker = new Worker(new URL('../workers/explorer-worker.ts', import.meta.url), { type: 'module' });
    worker.onmessage = (e: MessageEvent<Output>) => receive(e.data);
    worker.onerror = e => { e.preventDefault(); void fallback(); };
    timer = setTimeout(fallback, 4000);
    listeners.engine('worker');
  } catch {
    void fallback();
  }

  function bodies() {
    if (wantsBodies) return;
    wantsBodies = true;
    send({ type: 'bodies' });
  }

  return {
    bodies,
    query(state: ExplorerState, marked: string[] | null, limit: number) {
      cancelExport();
      latest = { type: 'query', seq: ++seq, state, marked, limit };
      if (state.q.trim()) bodies();
      send(latest);
    },
    export() {
      return new Promise<ExplorerStory[]>((resolve, reject) => {
        if (!latest || stopped || pending || (!worker && !inline)) return reject(new Error('View unavailable'));
        pending = { resolve, reject };
        send({ type: 'export', seq, state: latest.state, marked: latest.marked });
      });
    },
    stop() {
      stopped = true;
      endWorker();
      cancelExport();
      abort.abort();
      inline?.stop();
    },
  };
}

export type ExplorerClient = ReturnType<typeof createExplorerClient>;
