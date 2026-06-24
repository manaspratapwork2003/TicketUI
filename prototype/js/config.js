/**
 * App configuration (no secrets). Override in config.local.js (gitignored).
 */
window.APP_CONFIG = window.APP_CONFIG || {
  logoDev: {
    /** Publishable key (pk_...) — safe for img.logo.dev in the browser */
    publishableKey: null,
    /** Secret key (sk_...) — local dev only; used to prefetch brand logo URLs */
    secretKey: null,
    /** Image CDN options */
    size: 128,
    format: "png",
    /** Cache prefetched logo URLs in sessionStorage */
    cachePrefetched: true,
  },
};
