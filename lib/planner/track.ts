// Sends a Google Analytics event when GA is on the page; does nothing otherwise.
export function track(name: string, params: Record<string, unknown> = {}): void {
  if (typeof window === 'undefined') return;
  const w = window as unknown as { gtag?: (...args: unknown[]) => void };
  try {
    w.gtag?.('event', name, params);
  } catch {
    // Analytics must never break the planner.
  }
}
