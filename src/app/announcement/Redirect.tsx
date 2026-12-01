'use client';

import { useEffect } from 'react';

// Built from parts so the full URL never appears as a plain string in the page source.
const TARGET = ['https://www.youtube.com/watch', '?v=', 'dQw4w9WgXcQ'].join('');

export default function Redirect() {
  useEffect(() => {
    // Client-side redirect on purpose: preview bots don't run JS, so they never
    // see the destination. replace() keeps this page out of browser history.
    window.location.replace(TARGET);
  }, []);

  return (
    <main className="flex min-h-screen items-center justify-center">
      <p className="font-mono text-sm opacity-60">Loading…</p>
    </main>
  );
}
