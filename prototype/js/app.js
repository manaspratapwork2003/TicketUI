/**

 * Propelis Tickets — Main application controller

 */

(function initApp() {

  const state = {

    phase: "idle", // idle | searching | dashboard

    searchQuery: "",

    selectedCustomerId: null,

    selectedApplication: null,

    timeRange: "lastMonth",

    theme: "dark",

    listFocusIndex: -1,

  };



  const MOBILE_BREAKPOINT = 1024;



  // DOM refs

  const searchHero = document.getElementById("search-hero");

  const searchInput = document.getElementById("search-input");

  const searchClear = document.getElementById("search-clear");

  const explorerPanel = document.getElementById("explorer-panel");

  const explorerBackdrop = document.getElementById("explorer-backdrop");

  const explorerClose = document.getElementById("explorer-close");

  const customerList = document.getElementById("customer-list");

  const customerCount = document.getElementById("customer-count");

  const dashboard = document.getElementById("dashboard");

  const hintText = document.getElementById("hint-text");

  const themeToggle = document.getElementById("theme-toggle");

  const backBtn = document.getElementById("back-btn");

  const breadcrumbCurrent = document.getElementById("breadcrumb-current");

  const customerLogoWrap = document.getElementById("customer-logo-wrap");

  const customerRegionBadge = document.getElementById("customer-region-badge");



  const elCustomerName = document.getElementById("customer-name");

  const elAddress = document.getElementById("customer-address");

  const elIndustry = document.getElementById("customer-industry");

  const elRegion = document.getElementById("customer-region");

  const elContactPerson = document.getElementById("contact-person");

  const elContactEmail = document.getElementById("contact-email");

  const elContactPhone = document.getElementById("contact-phone");

  const elPocName = document.getElementById("poc-name");

  const elPocDept = document.getElementById("poc-dept");

  const elPocEmail = document.getElementById("poc-email");

  const elPocPhone = document.getElementById("poc-phone");

  const elPocTimezone = document.getElementById("poc-timezone");



  const appTriggerLabel = document.getElementById("app-trigger-label");
  const rangeTriggerLabel = document.getElementById("range-trigger-label");
  const appDropdown = document.getElementById("app-dropdown");
  const appTrigger = document.getElementById("app-trigger");

  const appMenu = document.getElementById("app-menu");

  const rangeDropdown = document.getElementById("range-dropdown");

  const rangeTrigger = document.getElementById("range-trigger");

  const rangeMenu = document.getElementById("range-menu");



  const analyticsTotal = document.getElementById("analytics-total");

  const metricPending = document.getElementById("metric-pending");

  const metricCompleted = document.getElementById("metric-completed");

  const metricInProgress = document.getElementById("metric-inprogress");

  const barPending = document.getElementById("bar-pending");

  const barCompleted = document.getElementById("bar-completed");

  const barInProgress = document.getElementById("bar-inprogress");

  const pctPending = document.getElementById("pct-pending");

  const pctCompleted = document.getElementById("pct-completed");

  const pctInProgress = document.getElementById("pct-inprogress");

  const trendPending = document.getElementById("trend-pending");

  const trendCompleted = document.getElementById("trend-completed");

  const trendInProgress = document.getElementById("trend-inprogress");



  const dashboardSections = document.querySelectorAll(".dashboard-section");

  const analyticsSection = document.getElementById("analytics-section");



  let heroScrollHidden = false;

  let scrollTicking = false;

  const SCROLL_HIDE_THRESHOLD = 60;



  gsap.set(explorerPanel, { x: "-100%", opacity: 0, visibility: "hidden" });

  Animations.setSearchIdle(searchHero);

  Animations.playSearchLoadIn(searchHero);



  function isMobileLayout() {

    return window.innerWidth <= MOBILE_BREAKPOINT;

  }



  function setExplorerBackdropVisible(visible) {

    if (!explorerBackdrop) return;

    explorerBackdrop.hidden = !visible;

    explorerBackdrop.setAttribute("aria-hidden", visible ? "false" : "true");

    document.documentElement.classList.toggle("explorer-open", visible && isMobileLayout());

  }



  function handleScrollNav() {

    if (state.phase !== "dashboard") return;



    const shouldHide = window.scrollY > SCROLL_HIDE_THRESHOLD;

    if (shouldHide === heroScrollHidden) return;



    heroScrollHidden = shouldHide;

    Animations.setHeroScrollHidden(searchHero, shouldHide);

  }



  function onWindowScroll() {

    if (scrollTicking) return;

    scrollTicking = true;

    requestAnimationFrame(() => {

      handleScrollNav();

      scrollTicking = false;

    });

  }



  window.addEventListener("scroll", onWindowScroll, { passive: true });



  function setTheme(theme, persist = true) {

    state.theme = theme;

    document.documentElement.setAttribute("data-theme", theme);

    themeToggle.innerHTML = theme === "dark"

      ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'

      : '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';

    if (persist) {

      UIHelpers.persistTheme(theme);

    }

  }



  function getFilteredCustomers() {

    return filterCustomers(state.searchQuery);

  }



  function buildCustomerListItem(customer, index) {

    const li = document.createElement("li");

    li.setAttribute("role", "presentation");



    const btn = document.createElement("button");

    btn.type = "button";

    btn.className = "customer-item" + (state.selectedCustomerId === customer.id ? " active" : "");

    btn.dataset.id = customer.id;

    btn.setAttribute("role", "option");

    btn.setAttribute("aria-selected", state.selectedCustomerId === customer.id ? "true" : "false");

    btn.id = `customer-option-${customer.id}`;



    if (index === state.listFocusIndex) {

      btn.classList.add("focused");

    }



    const avatar = UIHelpers.createBrandAvatar(customer, { size: "sm" });

    const body = document.createElement("span");

    body.className = "customer-item-body";

    body.innerHTML = `

      <span class="name">${UIHelpers.escapeHtml(customer.name)}</span>

      <span class="meta">${UIHelpers.escapeHtml(customer.industry)} · ${UIHelpers.escapeHtml(customer.region)}</span>

      <span class="ticket-preview">${UIHelpers.escapeHtml(getTicketPreview(customer))}</span>

    `;



    btn.appendChild(avatar);

    btn.appendChild(body);

    btn.addEventListener("click", () => selectCustomer(customer.id));

    li.appendChild(btn);

    return li;

  }



  function renderCustomerList() {

    const query = state.searchQuery.trim();

    const filtered = getFilteredCustomers();

    const isFiltering = query.length > 0;



    gsap.killTweensOf(".customer-item");



    if (filtered.length === 0 && isFiltering) {

      customerCount.textContent = "No matches";

      customerList.innerHTML = '<li class="empty-state" role="presentation">No customers found</li>';

      state.listFocusIndex = -1;

      return;

    }



    if (filtered.length === 0) {

      customerCount.textContent = "0 clients";

      customerList.innerHTML = '<li class="empty-state" role="presentation">No customers available</li>';

      state.listFocusIndex = -1;

      return;

    }



    if (state.listFocusIndex >= filtered.length) {

      state.listFocusIndex = filtered.length - 1;

    }



    customerCount.textContent = query

      ? `${filtered.length} match${filtered.length !== 1 ? "es" : ""}`

      : `${filtered.length} client${filtered.length !== 1 ? "s" : ""} · type to filter`;



    customerList.innerHTML = "";

    filtered.forEach((customer, i) => {

      const li = buildCustomerListItem(customer, i);

      const btn = li.querySelector(".customer-item");

      customerList.appendChild(li);



      if (isFiltering) {

        gsap.set(btn, { opacity: 1, x: 0 });

      } else {

        gsap.fromTo(

          btn,

          { opacity: 0, x: -12 },

          { opacity: 1, x: 0, duration: 0.3, delay: i * 0.04, ease: "power2.out" },

        );

      }

    });

  }



  function setDropdownOpen(container, trigger, isOpen) {

    container.classList.toggle("open", isOpen);

    trigger.setAttribute("aria-expanded", isOpen ? "true" : "false");

  }



  function buildDropdownMenu(menuEl, items, activeId, onSelect) {

    menuEl.innerHTML = "";

    items.forEach((item) => {

      const btn = document.createElement("button");

      btn.type = "button";

      btn.className = "dropdown-item" + (item.id === activeId ? " active" : "");

      btn.textContent = item.label;

      btn.setAttribute("role", "option");

      btn.setAttribute("aria-selected", item.id === activeId ? "true" : "false");

      btn.addEventListener("click", (e) => {

        e.stopPropagation();

        onSelect(item.id);

        closeAllDropdowns();

      });

      menuEl.appendChild(btn);

    });

  }



  function closeAllDropdowns() {

    setDropdownOpen(appDropdown, appTrigger, false);

    setDropdownOpen(rangeDropdown, rangeTrigger, false);

  }



  function setupDropdown(container, trigger, menu, getItems, getActive, onSelect) {

    trigger.addEventListener("click", (e) => {

      e.stopPropagation();

      const isOpen = container.classList.contains("open");

      closeAllDropdowns();

      if (!isOpen) {

        buildDropdownMenu(menu, getItems(), getActive(), onSelect);

        setDropdownOpen(container, trigger, true);

      }

    });

  }



  function renderCustomerLogo(customer) {

    customerLogoWrap.innerHTML = "";

    customerLogoWrap.appendChild(UIHelpers.createBrandAvatar(customer, { size: "lg" }));

  }



  function populateDashboard(customer) {

    renderCustomerLogo(customer);

    elCustomerName.textContent = customer.name;

    breadcrumbCurrent.textContent = customer.name;

    customerRegionBadge.textContent = customer.region;

    elAddress.textContent = customer.address;

    elIndustry.textContent = customer.industry;

    elRegion.textContent = customer.region;

    elContactPerson.textContent = customer.contactPerson;

    UIHelpers.setContactField(elContactEmail, "email", customer.contactEmail);

    UIHelpers.setContactField(elContactPhone, "phone", customer.contactPhone);



    const poc = customer.propelisPOC;

    elPocName.textContent = poc.name;

    elPocDept.textContent = poc.department;

    UIHelpers.setContactField(elPocEmail, "email", poc.email);

    UIHelpers.setContactField(elPocPhone, "phone", poc.phone);

    elPocTimezone.textContent = poc.timezone ?? "—";



    if (!state.selectedApplication || !customer.applications.includes(state.selectedApplication)) {

      state.selectedApplication = customer.applications[0];

    }



    if (appTriggerLabel) {
      appTriggerLabel.textContent = formatAppName(state.selectedApplication);
    }

    updateMetrics(customer, false);

  }



  function updateMetricMeta(pctEl, trendEl, pct, trend) {

    pctEl.textContent = `${pct}% of total`;

    trendEl.textContent = trend.text;

    trendEl.className = "metric-trend";

    if (trend.direction === "up") {

      trendEl.classList.add("trend-up");

    } else if (trend.direction === "down") {

      trendEl.classList.add("trend-down");

    } else {

      trendEl.classList.add("trend-neutral");

    }

  }



  function updateMetrics(customer, animate = true) {

    const { current, previous, summary } = getMetricsWithTrend(

      customer,

      state.timeRange,

      state.selectedApplication,

    );



    const values = [current.pending, current.completed, current.inProgress];

    const prevValues = [previous.pending, previous.completed, previous.inProgress];

    const elements = [metricPending, metricCompleted, metricInProgress];

    const bars = [barPending, barCompleted, barInProgress];

    const barWidths = [

      summary.barWidths.pending,

      summary.barWidths.completed,

      summary.barWidths.inProgress,

    ];

    const pcts = [summary.percentages.pending, summary.percentages.completed, summary.percentages.inProgress];

    const pctEls = [pctPending, pctCompleted, pctInProgress];

    const trendEls = [trendPending, trendCompleted, trendInProgress];



    analyticsTotal.textContent = `${summary.total.toLocaleString()} total ticket${summary.total !== 1 ? "s" : ""}`;



    pctEls.forEach((el, i) => {

      updateMetricMeta(el, trendEls[i], pcts[i], UIHelpers.formatTrend(values[i], prevValues[i]));

    });



    if (animate) {

      Animations.playMetricsUpdate(elements, values, bars, barWidths);

      Animations.pulseSection(analyticsSection);

    } else {

      elements.forEach((el, i) => { el.textContent = values[i].toLocaleString(); });

      bars.forEach((bar, i) => {

        bar.style.width = `${barWidths[i]}%`;

      });

    }



    const rangeLabel = TIME_RANGES.find((r) => r.id === state.timeRange);

    if (rangeTriggerLabel) {
      rangeTriggerLabel.textContent = rangeLabel ? rangeLabel.label : "Time Range";
    }

  }



  function focusSearch() {

    if (state.phase === "idle") {

      state.phase = "searching";

      Animations.playSearchFocus(searchHero, explorerPanel, hintText);

      setExplorerBackdropVisible(isMobileLayout());

      renderCustomerList();

    }

  }



  function exitDashboard() {

    state.phase = "searching";

    state.selectedCustomerId = null;

    state.listFocusIndex = -1;

    dashboard.classList.remove("visible");

    Animations.playDashboardExit(dashboard, dashboardSections);

    heroScrollHidden = false;

    Animations.resetHeroScroll(searchHero);

    window.scrollTo(0, 0);

    renderCustomerList();

    searchInput.focus();

  }



  function selectCustomer(id) {

    const customer = getCustomerById(id);

    if (!customer) return;



    state.selectedCustomerId = id;

    state.selectedApplication = customer.applications[0];

    state.phase = "dashboard";

    state.listFocusIndex = getFilteredCustomers().findIndex((c) => c.id === id);



    if (isMobileLayout()) {

      setExplorerBackdropVisible(false);

    }



    window.scrollTo(0, 0);

    heroScrollHidden = false;

    Animations.resetHeroScroll(searchHero);



    renderCustomerList();

    populateDashboard(customer);

    dashboard.classList.add("visible");

    Animations.playDashboardEnter(dashboard, dashboardSections);

  }



  function onApplicationChange(app) {

    state.selectedApplication = app;

    if (appTriggerLabel) {
      appTriggerLabel.textContent = formatAppName(app);
    }

    const customer = getCustomerById(state.selectedCustomerId);

    if (customer) updateMetrics(customer, true);

  }



  function onTimeRangeChange(range) {

    state.timeRange = range;

    const customer = getCustomerById(state.selectedCustomerId);

    if (customer) updateMetrics(customer, true);

  }



  function moveListFocus(delta) {

    const filtered = getFilteredCustomers();

    if (!filtered.length) return;



    if (state.listFocusIndex < 0) {

      state.listFocusIndex = 0;

    } else {

      state.listFocusIndex = Math.max(0, Math.min(filtered.length - 1, state.listFocusIndex + delta));

    }



    renderCustomerList();

    const active = document.getElementById(`customer-option-${filtered[state.listFocusIndex].id}`);

    active?.scrollIntoView({ block: "nearest" });

    active?.focus();

  }



  function confirmListFocus() {

    const filtered = getFilteredCustomers();

    if (state.listFocusIndex >= 0 && filtered[state.listFocusIndex]) {

      selectCustomer(filtered[state.listFocusIndex].id);

    }

  }



  searchInput.addEventListener("focus", focusSearch);

  searchInput.addEventListener("input", (e) => {

    state.searchQuery = e.target.value;

    state.listFocusIndex = -1;

    searchClear.hidden = !state.searchQuery;

    if (state.phase === "idle") focusSearch();

    renderCustomerList();

  });



  searchClear.addEventListener("click", () => {

    state.searchQuery = "";

    state.listFocusIndex = -1;

    searchInput.value = "";

    searchClear.hidden = true;

    renderCustomerList();

    searchInput.focus();

  });



  backBtn.addEventListener("click", exitDashboard);



  explorerClose?.addEventListener("click", () => {

    if (state.phase === "dashboard") return;

    searchInput.blur();

    setExplorerBackdropVisible(false);

  });



  explorerBackdrop?.addEventListener("click", () => {

    if (state.phase === "dashboard") return;

    searchInput.blur();

    setExplorerBackdropVisible(false);

  });



  themeToggle.addEventListener("click", () => {

    setTheme(state.theme === "dark" ? "light" : "dark");

  });



  setupDropdown(

    appDropdown,

    appTrigger,

    appMenu,

    () => {

      const customer = getCustomerById(state.selectedCustomerId);

      return (customer?.applications ?? []).map((a) => ({ id: a, label: formatAppName(a) }));

    },

    () => state.selectedApplication,

    onApplicationChange,

  );



  setupDropdown(

    rangeDropdown,

    rangeTrigger,

    rangeMenu,

    () => TIME_RANGES,

    () => state.timeRange,

    onTimeRangeChange,

  );



  document.addEventListener("click", closeAllDropdowns);



  window.addEventListener("resize", () => {

    if (state.phase === "searching") {

      setExplorerBackdropVisible(isMobileLayout());

    }

  });



  document.addEventListener("keydown", (e) => {

    const isInput = e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA";

    const isSearchFocused = document.activeElement === searchInput;



    if (e.key === "/" && !isInput) {

      e.preventDefault();

      searchInput.focus();

    }



    if (isSearchFocused && (e.key === "ArrowDown" || e.key === "ArrowUp")) {

      e.preventDefault();

      moveListFocus(e.key === "ArrowDown" ? 1 : -1);

    }



    if (isSearchFocused && e.key === "Enter" && state.listFocusIndex >= 0) {

      e.preventDefault();

      confirmListFocus();

    }



    if (e.key === "Escape") {

      if (state.phase === "dashboard") {

        exitDashboard();

      } else if (isMobileLayout() && state.phase === "searching" && !explorerBackdrop?.hidden) {

        searchInput.blur();

        setExplorerBackdropVisible(false);

      } else if (isInput) {

        searchInput.blur();

      }

      closeAllDropdowns();

    }

  });



  const storedTheme = UIHelpers.loadStoredTheme();

  setTheme(storedTheme ?? "dark", false);

  searchClear.hidden = true;

})();


