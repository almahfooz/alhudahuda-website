"use strict";
(() => {
  function setLanguage(value, persist = false) {
    const lang = value === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-language]").forEach(el => { el.hidden = el.dataset.language !== lang; });
    document.querySelectorAll("[data-en][data-ar]").forEach(el => { el.textContent = el.dataset[lang]; });
    document.querySelectorAll("[data-set-language]").forEach(el => {
      if (el.dataset.setLanguage === lang) el.setAttribute("aria-current", "true");
      else el.removeAttribute("aria-current");
    });
    document.querySelectorAll("[data-policy-link]").forEach(el => {
      const url = new URL(el.getAttribute("href"), location.href);
      url.searchParams.set("lang", lang);
      el.setAttribute("href", url.pathname + url.search + url.hash);
    });
    const heading = document.querySelector(`[data-language="${lang}"] h1`);
    document.title = heading.textContent + " | alhudahuda";
    if (persist) {
      try { localStorage.setItem("alhudahuda-language", lang); } catch {}
      try { const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url); } catch {}
    }
  }
  let initial = new URLSearchParams(location.search).get("lang");
  if (!initial) { try { initial = localStorage.getItem("alhudahuda-language"); } catch {} }
  setLanguage(initial);
  document.querySelectorAll("[data-set-language]").forEach(el => {
    el.addEventListener("click", event => { event.preventDefault(); setLanguage(el.dataset.setLanguage, true); });
  });
})();
