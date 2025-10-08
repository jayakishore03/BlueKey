// Lightweight loader for THREE as a global from CDN (no npm dependency)
// Exposes a promise that resolves to window.THREE when the script is loaded

declare global {
  interface Window {
    THREE?: any;
  }
}

let threePromise: Promise<any> | null = null;

export function loadThree(): Promise<any> {
  if (typeof window === 'undefined') return Promise.resolve(null);
  if (window.THREE) return Promise.resolve(window.THREE);
  if (threePromise) return threePromise;

  threePromise = new Promise((resolve, reject) => {
    const existing = document.querySelector('script[data-three-cdn]') as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener('load', () => resolve(window.THREE));
      existing.addEventListener('error', () => reject(new Error('Failed to load THREE')));
      return;
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/three@0.158.0/build/three.min.js';
    script.async = true;
    script.defer = true;
    script.setAttribute('data-three-cdn', '1');
    script.onload = () => resolve(window.THREE);
    script.onerror = () => reject(new Error('Failed to load THREE'));
    document.head.appendChild(script);
  });

  return threePromise;
}


