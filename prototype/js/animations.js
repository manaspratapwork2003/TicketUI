/**
 * GSAP animation orchestration
 */
const Animations = (() => {
  const EASE = "power3.inOut";
  const EASE_OUT = "power3.out";

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function focusLeft() {
    return window.innerWidth <= 1024 ? "1rem" : "calc(280px + 2rem)";
  }

  function focusWidth() {
    return window.innerWidth <= 1024 ? "calc(100vw - 2rem)" : "min(420px, calc(100vw - 320px))";
  }

  function setSearchIdle(heroEl) {
    heroEl.classList.remove("is-compact");
    if (prefersReducedMotion()) {
      gsap.set(heroEl, {
        top: "50%",
        left: "50%",
        xPercent: -50,
        yPercent: -50,
        width: "min(560px, 92vw)",
        opacity: 1,
        scale: 1,
      });
      return;
    }
    gsap.set(heroEl, {
      top: "50%",
      left: "50%",
      xPercent: -50,
      yPercent: -50,
      width: "min(560px, 92vw)",
    });
  }

  function playSearchLoadIn(heroEl) {
    if (prefersReducedMotion()) {
      gsap.set(heroEl, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    gsap.fromTo(
      heroEl,
      { opacity: 0, scale: 0.92, y: 12 },
      { opacity: 1, scale: 1, y: 0, duration: 0.9, ease: EASE_OUT, delay: 0.15 },
    );
  }

  function playSearchFocus(heroEl, explorerEl, hintEl) {
    heroEl.classList.add("is-compact");

    if (prefersReducedMotion()) {
      gsap.set(heroEl, {
        top: "2rem",
        left: focusLeft(),
        xPercent: 0,
        yPercent: 0,
        width: focusWidth(),
        opacity: 1,
      });
      gsap.set(explorerEl, { x: 0, opacity: 1, visibility: "visible" });
      if (hintEl) gsap.set(hintEl, { opacity: 0, visibility: "hidden" });
      return gsap.timeline();
    }

    const tl = gsap.timeline();
    tl.to(heroEl, {
      top: "2rem",
      left: focusLeft(),
      xPercent: 0,
      yPercent: 0,
      width: focusWidth(),
      duration: 0.7,
      ease: EASE,
    }, 0);
    tl.to(explorerEl, {
      x: 0,
      opacity: 1,
      visibility: "visible",
      duration: 0.6,
      ease: EASE_OUT,
    }, 0.1);
    if (hintEl) {
      tl.to(hintEl, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => gsap.set(hintEl, { visibility: "hidden" }),
      }, 0);
    }
    return tl;
  }

  function playSearchIdleReset(heroEl, explorerEl, dashboardEl, hintEl) {
    heroEl.classList.remove("is-compact");
    setSearchIdle(heroEl);
    gsap.set(explorerEl, { x: "-100%", opacity: 0, visibility: "hidden" });
    gsap.set(dashboardEl, { opacity: 0, visibility: "hidden" });
    if (hintEl) gsap.set(hintEl, { opacity: 1, visibility: "visible" });
  }

  function playDashboardEnter(dashboardEl, sections) {
    if (prefersReducedMotion()) {
      gsap.set(dashboardEl, { opacity: 1, visibility: "visible" });
      gsap.set(sections, { opacity: 1, y: 0 });
      return gsap.timeline();
    }

    gsap.set(dashboardEl, { visibility: "visible" });
    const tl = gsap.timeline();
    tl.to(dashboardEl, { opacity: 1, duration: 0.4, ease: EASE_OUT });
    tl.fromTo(
      sections,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: EASE_OUT },
      0.1,
    );
    return tl;
  }

  function playDashboardExit(dashboardEl, sections) {
    if (prefersReducedMotion()) {
      gsap.set(dashboardEl, { opacity: 0, visibility: "hidden" });
      return gsap.timeline();
    }
    const tl = gsap.timeline();
    tl.to(sections, { opacity: 0, y: 20, duration: 0.3, stagger: 0.04, ease: EASE });
    tl.to(dashboardEl, {
      opacity: 0,
      duration: 0.3,
      onComplete: () => gsap.set(dashboardEl, { visibility: "hidden" }),
    }, 0.1);
    return tl;
  }

  function playMetricsUpdate(elements, values, bars, barWidths) {
    if (prefersReducedMotion()) {
      elements.forEach((el, i) => { el.textContent = values[i].toLocaleString(); });
      bars.forEach((bar, i) => { bar.style.width = `${barWidths[i]}%`; });
      return;
    }

    elements.forEach((el, i) => {
      const obj = { val: parseInt(el.textContent.replace(/,/g, ""), 10) || 0 };
      gsap.to(obj, {
        val: values[i],
        duration: 1.2,
        ease: "power2.out",
        onUpdate: () => { el.textContent = Math.round(obj.val).toLocaleString(); },
      });
    });

    bars.forEach((bar, i) => {
      gsap.to(bar, {
        width: `${barWidths[i]}%`,
        duration: 1.2,
        ease: "power2.out",
        overwrite: true,
      });
    });
  }

  function pulseSection(sectionEl) {
    if (prefersReducedMotion() || !sectionEl) return;
    gsap.fromTo(
      sectionEl,
      { boxShadow: "0 0 0 rgba(99,102,241,0)" },
      {
        boxShadow: "0 0 30px rgba(99,102,241,0.15)",
        duration: 0.4,
        yoyo: true,
        repeat: 1,
        ease: EASE_OUT,
      },
    );
  }

  function setHeroScrollHidden(heroEl, hidden) {
    const hideY = -(heroEl.offsetHeight + 24);

    if (prefersReducedMotion()) {
      gsap.set(heroEl, {
        y: hidden ? hideY : 0,
        opacity: hidden ? 0 : 1,
        pointerEvents: hidden ? "none" : "auto",
      });
      document.documentElement.classList.toggle("nav-scroll-hidden", hidden);
      return;
    }

    gsap.to(heroEl, {
      y: hidden ? hideY : 0,
      opacity: hidden ? 0 : 1,
      duration: 0.35,
      ease: EASE_OUT,
      overwrite: true,
      onStart: () => {
        heroEl.style.pointerEvents = hidden ? "none" : "auto";
      },
    });
    document.documentElement.classList.toggle("nav-scroll-hidden", hidden);
  }

  function resetHeroScroll(heroEl) {
    gsap.killTweensOf(heroEl);
    gsap.set(heroEl, { y: 0, opacity: 1, pointerEvents: "auto" });
    document.documentElement.classList.remove("nav-scroll-hidden");
  }

  return {
    setSearchIdle,
    playSearchLoadIn,
    playSearchFocus,
    playSearchIdleReset,
    playDashboardEnter,
    playDashboardExit,
    playMetricsUpdate,
    pulseSection,
    setHeroScrollHidden,
    resetHeroScroll,
  };
})();
