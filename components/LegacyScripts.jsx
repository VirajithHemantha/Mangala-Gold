'use client';
import { useEffect } from 'react';

// Loads the original page scripts in order, after React has rendered the markup.
// Edit public/js/config.js to change names, dates, events and RSVP settings.
const SCRIPTS = ['/js/config.js', '/js/bloom.js', '/js/app.js'];

export default function LegacyScripts() {
  useEffect(() => {
    if (window.__inviteLoaded) return;
    window.__inviteLoaded = true;
    let chain = Promise.resolve();
    SCRIPTS.forEach((src) => {
      chain = chain.then(() => new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src;
        s.async = false;
        s.onload = resolve;
        s.onerror = reject;
        document.body.appendChild(s);
      }));
    });
  }, []);
  return null;
}
