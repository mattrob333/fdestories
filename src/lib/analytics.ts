type EventData = Record<string, string | number | boolean>;

declare global {
  interface Window {
    va?: (...args: unknown[]) => void;
    vaq?: unknown[][];
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/** Sends a lightweight custom event to Vercel Web Analytics and optional GA4. */
export function trackEvent(name: string, data?: EventData): void {
  if (typeof window === 'undefined') return;
  try {
    if (typeof window.va === 'function') {
      window.va('event', data ? { name, data } : { name });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, data ?? {});
    }
  } catch {
    // Analytics must never interrupt user actions.
  }
}
