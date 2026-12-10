/* Nexora opening animation: short, accessible, and fail-safe. */
(() => {
  'use strict';
  const KEY = 'nx-intro-v8';
  const HOLD = 1750;
  const DEADLINE = 2350;
  const classes = ['intro-pending', 'intro-playing', 'intro-leaving'];
  const root = document.documentElement;

  function init() {
    const overlay = document.getElementById('nexora-intro');
    const skip = document.getElementById('intro-skip');
    const closeWithoutPlaying = () => {
      if (overlay) overlay.hidden = true;
      root.classList.remove(...classes);
    };
    if (!overlay || !skip || !root.classList.contains('intro-pending')) {
      closeWithoutPlaying();
      return;
    }

    // Match the site's current language, including privacy-mode storage errors.
    let selected;
    try { selected = localStorage.getItem('nx-lang'); } catch (_) {}
    const language = selected === '0' || selected === '1' || selected === '2'
      ? Number(selected)
      : /^sq/i.test(navigator.language || '') ? 1
      : /^mk/i.test(navigator.language || '') ? 2 : 0;
    const skipText = ['Skip intro', 'Kalo hyrjen', 'Прескокни вовед'][language];
    const skipLabel = skip.querySelector('[data-intro-skip-label], .intro-skip-label, .skip-label');
    if (skipLabel) skipLabel.textContent = skipText;
    else skip.textContent = skipText;
    skip.setAttribute('aria-label', skipText);
    overlay.setAttribute('aria-label', ['Opening animation', 'Animacioni hyrës', 'Воведна анимација'][language]);

    const reduce = typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    let played = false;
    try { played = Boolean(sessionStorage.getItem(KEY)); } catch (_) {}
    const elapsed = Number.isFinite(window.__nxIntroBootstrapAt)
      ? Math.max(0, performance.now() - window.__nxIntroBootstrapAt) : 0;

    // Never lock the page for a slow-loading script or on an old browser without
    // inert support; the introduction is decorative, not a loading requirement.
    if (played || location.hash || (reduce && reduce.matches) || document.hidden ||
        !('inert' in HTMLElement.prototype) || elapsed > 800) {
      closeWithoutPlaying();
      return;
    }

    try { sessionStorage.setItem(KEY, '1'); } catch (_) {}
    const activeBefore = document.activeElement;
    const madeInert = [];
    let node = overlay;
    while (node && node !== document.body && node.parentElement) {
      for (const sibling of node.parentElement.children) {
        if (sibling === node || !(sibling instanceof HTMLElement) ||
            /^(SCRIPT|STYLE|LINK|TEMPLATE|NOSCRIPT)$/.test(sibling.tagName)) continue;
        if (!sibling.inert && !sibling.hasAttribute('inert')) {
          sibling.inert = true;
          madeInert.push(sibling);
        }
      }
      if (node.parentElement === document.body) break;
      node = node.parentElement;
    }

    let completed = false, fadeTimer = 0, finishTimer = 0;
    const originalOverflow = root.style.overflow;
    root.style.overflow = 'hidden';
    overlay.hidden = false;
    overlay.removeAttribute('aria-hidden');
    root.classList.add('intro-playing');

    function cleanup(restoreFocus = true) {
      if (completed) return;
      completed = true;
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
      skip.removeEventListener('click', onSkip);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pagehide', onPageHide);
      if (reduce) {
        if (reduce.removeEventListener) reduce.removeEventListener('change', onPreference);
        else if (reduce.removeListener) reduce.removeListener(onPreference);
      }
      const introHadFocus = overlay.contains(document.activeElement);
      closeWithoutPlaying();
      overlay.setAttribute('aria-hidden', 'true');
      root.style.overflow = originalOverflow;
      for (const item of madeInert) item.inert = false;

      // A keyboard user who tabbed to Skip gets a meaningful focus destination.
      // On an untouched natural finish, leave the document's focus alone.
      if (restoreFocus && introHadFocus) {
        let destination = activeBefore && activeBefore !== document.body &&
          activeBefore !== root && !overlay.contains(activeBefore) && activeBefore.isConnected
          ? activeBefore : document.querySelector('main');
        if (destination && typeof destination.focus === 'function') {
          let temporaryTabIndex = false;
          if (destination.tabIndex < 0 && !destination.hasAttribute('tabindex')) {
            destination.setAttribute('tabindex', '-1');
            temporaryTabIndex = true;
          }
          try { destination.focus({ preventScroll: true }); }
          catch (_) { destination.focus(); }
          if (temporaryTabIndex) {
            destination.addEventListener('blur', () => destination.removeAttribute('tabindex'), { once: true });
          }
        }
      }
    }

    function onSkip(event) { event.preventDefault(); cleanup(); }
    function onKey(event) {
      if (event.key === 'Escape') { event.preventDefault(); cleanup(); }
    }
    function onVisibility() { if (document.hidden) cleanup(false); }
    function onPageHide() { cleanup(false); }
    function onPreference(event) { if (event.matches) cleanup(); }
    skip.addEventListener('click', onSkip);
    document.addEventListener('keydown', onKey);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pagehide', onPageHide);
    if (reduce) {
      if (reduce.addEventListener) reduce.addEventListener('change', onPreference);
      else if (reduce.addListener) reduce.addListener(onPreference);
    }

    // Keep enough time for the exit transition even on slightly delayed starts.
    // The absolute deadline counts from the optional head bootstrap timestamp.
    fadeTimer = window.setTimeout(() => {
      if (!completed) root.classList.add('intro-leaving');
    }, Math.max(0, HOLD - elapsed));
    finishTimer = window.setTimeout(() => cleanup(), Math.max(0, DEADLINE - elapsed));
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
