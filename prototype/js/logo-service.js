/**
 * Logo.dev integration — official brand logos by domain.
 * Docs: https://www.logo.dev/docs/platform/api-keys
 *
 * Priority:
 * 1. Publishable key → img.logo.dev CDN (client-safe)
 * 2. Secret key → prefetch /brand/{domain} and cache logo URL from response
 * 3. Local SVG fallback (assets/logos/{id}.svg)
 */
const LogoService = (() => {
  const CACHE_PREFIX = "propelis-logo:";
  const memoryCache = new Map();

  function getConfig() {
    return window.APP_CONFIG?.logoDev ?? {};
  }

  function getLocalFallback(customer) {
    return customer.logo ?? `assets/logos/${customer.id}.svg`;
  }

  function buildCdnUrl(domain) {
    const cfg = getConfig();
    const token = cfg.publishableKey;
    if (!token || !domain) return null;

    const params = new URLSearchParams({ token });
    if (cfg.size) params.set("size", String(cfg.size));
    if (cfg.format) params.set("format", cfg.format);

    return `https://img.logo.dev/${encodeURIComponent(domain)}?${params.toString()}`;
  }

  function readCache(domain) {
    const cfg = getConfig();
    if (memoryCache.has(domain)) return memoryCache.get(domain);

    if (!cfg.cachePrefetched) return null;

    try {
      const raw = sessionStorage.getItem(`${CACHE_PREFIX}${domain}`);
      if (raw) {
        memoryCache.set(domain, raw);
        return raw;
      }
    } catch {
      /* storage unavailable */
    }
    return null;
  }

  function writeCache(domain, url) {
    memoryCache.set(domain, url);
    const cfg = getConfig();
    if (!cfg.cachePrefetched) return;
    try {
      sessionStorage.setItem(`${CACHE_PREFIX}${domain}`, url);
    } catch {
      /* storage unavailable */
    }
  }

  /**
   * Synchronous URL for immediate img src (CDN or local fallback).
   */
  function getLogoUrl(customer) {
    const domain = customer.domain;
    if (!domain) return getLocalFallback(customer);

    const cdnUrl = buildCdnUrl(domain);
    if (cdnUrl) return cdnUrl;

    const cached = readCache(domain);
    if (cached) return cached;

    return getLocalFallback(customer);
  }

  /**
   * Prefetch via Logo.dev Brand API (secret key). Updates img when resolved.
   */
  async function prefetchLogo(customer) {
    const domain = customer.domain;
    if (!domain) return getLocalFallback(customer);

    const cdnUrl = buildCdnUrl(domain);
    if (cdnUrl) return cdnUrl;

    const cached = readCache(domain);
    if (cached) return cached;

    const secretKey = getConfig().secretKey;
    if (!secretKey) return getLocalFallback(customer);

    try {
      const response = await fetch(`https://api.logo.dev/brand/${encodeURIComponent(domain)}`, {
        headers: { Authorization: `Bearer ${secretKey}` },
      });

      if (response.status === 202) {
        return getLocalFallback(customer);
      }

      if (!response.ok) {
        return getLocalFallback(customer);
      }

      const data = await response.json();
      if (data.logo) {
        writeCache(domain, data.logo);
        return data.logo;
      }
    } catch {
      /* network or CORS — fall back silently */
    }

    return getLocalFallback(customer);
  }

  function isApiEnabled() {
    const cfg = getConfig();
    return Boolean(cfg.publishableKey || cfg.secretKey);
  }

  return {
    getLogoUrl,
    prefetchLogo,
    getLocalFallback,
    isApiEnabled,
  };
})();
