export function trackEvent(type: string): void {
  try {
    void fetch('https://tgtaro-roan.vercel.app/api/event', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore
  }
}
