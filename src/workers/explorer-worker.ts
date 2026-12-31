import { processor, type Input } from '../lib/explorer-engine';

self.postMessage({ type: 'boot' });
const engine = processor(message => self.postMessage(message), async url => {
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
});
self.onmessage = (event: MessageEvent<Input>) => engine.receive(event.data);
