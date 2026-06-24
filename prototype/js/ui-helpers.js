/**
 * Propelis Tickets — UI rendering helpers
 */
const UIHelpers = (() => {
  const THEME_STORAGE_KEY = "propelis-theme";

  function getCustomerInitials(customer) {
    const words = customer.name.replace(/[^a-zA-Z0-9\s]/g, "").trim().split(/\s+/);
    if (words.length >= 2) {
      return (words[0][0] + words[1][0]).toUpperCase();
    }
    return customer.name.slice(0, 2).toUpperCase();
  }

  function getLogoPath(customer) {
    if (typeof LogoService !== "undefined") {
      return LogoService.getLogoUrl(customer);
    }
    return customer.logo ?? `assets/logos/${customer.id}.svg`;
  }

  function getLocalLogoPath(customer) {
    return customer.logo ?? `assets/logos/${customer.id}.svg`;
  }

  function createBrandAvatar(customer, options = {}) {
    const { className = "brand-avatar", size = "md" } = options;
    const wrap = document.createElement("span");
    wrap.className = `${className} brand-avatar--${size}`;
    wrap.setAttribute("aria-hidden", "true");

    const img = document.createElement("img");
    img.className = "brand-avatar__img";
    img.src = getLogoPath(customer);
    img.alt = "";
    img.loading = "lazy";
    img.decoding = "async";
    img.referrerPolicy = "origin";

    const fallback = document.createElement("span");
    fallback.className = "brand-avatar__fallback";
    fallback.textContent = getCustomerInitials(customer);
    fallback.hidden = true;

    const localFallback = getLocalLogoPath(customer);

    img.addEventListener("error", () => {
      if (img.src !== localFallback && !img.dataset.fallbackTried) {
        img.dataset.fallbackTried = "true";
        img.src = localFallback;
        return;
      }
      img.hidden = true;
      fallback.hidden = false;
    });

    if (typeof LogoService !== "undefined" && LogoService.isApiEnabled() && customer.domain) {
      LogoService.prefetchLogo(customer).then((url) => {
        if (url && url !== img.src && url !== localFallback) {
          img.src = url;
        }
      });
    }

    wrap.appendChild(img);
    wrap.appendChild(fallback);
    return wrap;
  }

  function createContactLink(type, value) {
    const link = document.createElement("a");
    link.className = "contact-link";
    link.textContent = value;

    if (type === "email") {
      link.href = `mailto:${value}`;
    } else if (type === "phone") {
      link.href = `tel:${value.replace(/\s/g, "")}`;
    } else {
      link.replaceWith(document.createTextNode(value));
      return document.createTextNode(value);
    }

    return link;
  }

  function setContactField(el, type, value) {
    el.textContent = "";
    if (!value || value === "—") {
      el.textContent = "—";
      return;
    }
    el.appendChild(createContactLink(type, value));
  }

  function formatTrend(current, previous) {
    if (previous === 0) {
      return current > 0 ? { text: "New", direction: "up" } : { text: "—", direction: "neutral" };
    }
    const delta = ((current - previous) / previous) * 100;
    const rounded = Math.round(Math.abs(delta));
    if (rounded === 0) {
      return { text: "No change", direction: "neutral" };
    }
    return {
      text: `${delta > 0 ? "+" : "-"}${rounded}%`,
      direction: delta > 0 ? "up" : "down",
    };
  }

  function loadStoredTheme() {
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      return stored === "light" || stored === "dark" ? stored : null;
    } catch {
      return null;
    }
  }

  function persistTheme(theme) {
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      /* storage unavailable */
    }
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  return {
    THEME_STORAGE_KEY,
    getCustomerInitials,
    getLogoPath,
    getLocalLogoPath,
    createBrandAvatar,
    createContactLink,
    setContactField,
    formatTrend,
    loadStoredTheme,
    persistTheme,
    escapeHtml,
  };
})();
