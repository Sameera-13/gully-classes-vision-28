/**
 * Meta (Facebook) Pixel integration utility.
 *
 * - `initMetaPixel(pixelId)` — call once at app startup (idempotent).
 * - `trackViewContent / trackInitiateCheckout / trackPurchase` — convenience wrappers.
 *
 * Deduplication: a ref-based guard inside each component prevents double-fires
 * from React 18 Strict Mode.  The utility itself is stateless so that
 * navigating away and back correctly re-fires ViewContent.
 */

/* ------------------------------------------------------------------ */
/*  TypeScript declarations for the fbq global                        */
/* ------------------------------------------------------------------ */
declare global {
  interface Window {
    fbq: ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue?: unknown[] };
    _fbq: Window['fbq'];
  }
}

/* ------------------------------------------------------------------ */
/*  Initialisation                                                     */
/* ------------------------------------------------------------------ */
let pixelInitialised = false;

/**
 * Inject the Meta Pixel base code and fire a single PageView.
 * Safe to call multiple times — only the first call has any effect.
 */
export function initMetaPixel(pixelId: string | undefined): void {
  if (pixelInitialised || !pixelId) return;

  // Guard: if fbq already exists on the page (e.g. GTM injected it), skip script injection.
  if (typeof window.fbq === 'function') {
    pixelInitialised = true;
    return;
  }

  /* ---------- fbq stub (mirrors the official snippet) ---------- */
  const fbq: Window['fbq'] = function (...args: unknown[]) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue?.push(args);
    }
  } as Window['fbq'];

  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;

  /* ---------- Inject the remote script ---------- */
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  const firstScript = document.getElementsByTagName('script')[0];
  firstScript?.parentNode?.insertBefore(script, firstScript);

  /* ---------- Init + PageView ---------- */
  window.fbq('init', pixelId);
  window.fbq('track', 'PageView');

  pixelInitialised = true;
}

/* ------------------------------------------------------------------ */
/*  Generic event helper                                               */
/* ------------------------------------------------------------------ */

/**
 * Fire a standard Meta Pixel event.
 * No-op if the pixel has not been initialised.
 */
export function trackEvent(eventName: string, params?: Record<string, unknown>): void {
  if (typeof window.fbq !== 'function') return;
  if (params) {
    window.fbq('track', eventName, params);
  } else {
    window.fbq('track', eventName);
  }
}

/* ------------------------------------------------------------------ */
/*  Convenience wrappers                                               */
/* ------------------------------------------------------------------ */

/** Fire when the Donate page mounts. */
export function trackViewContent(params: {
  content_name: string;
  content_category?: string;
}): void {
  trackEvent('ViewContent', params);
}

/** Fire when the user clicks "Donate" and we begin checkout (before Razorpay opens). */
export function trackInitiateCheckout(params: {
  value: number;
  currency: string;
  content_name?: string;
}): void {
  trackEvent('InitiateCheckout', params);
}

/**
 * Fire **only** after the backend confirms successful Razorpay
 * payment verification (`status: 'success'`).
 */
export function trackPurchase(params: {
  value: number;
  currency: string;
  transaction_id?: string;
  content_name: string;
}): void {
  trackEvent('Purchase', params);
}
