(function () {
  const translations = window.portfolioCopy;
  const languageKey = "roque-adame-portfolio-language";

  function savedLanguage() {
    try { return localStorage.getItem(languageKey) === "es" ? "es" : "en"; }
    catch (_) { return "en"; }
  }

  function setLanguage(language) {
    const lang = language === "es" ? "es" : "en";
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translations[lang][element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-attr]").forEach((element) => {
      element.dataset.i18nAttr.split(",").forEach((entry) => {
        const [attribute, key] = entry.split(":");
        if (attribute && key && translations[lang][key] !== undefined) {
          element.setAttribute(attribute, translations[lang][key]);
        }
      });
    });
    document.querySelectorAll("[data-set-language]").forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.setLanguage === lang));
    });
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const localizedTitle = document.querySelector("[data-page-title]");
    const localizedDescription = document.querySelector("[data-page-description]");
    if (localizedTitle) document.title = localizedTitle.dataset[lang === "es" ? "pageTitleEs" : "pageTitle"] || document.title;
    if (ogTitle) ogTitle.content = document.title;
    if (metaDescription && localizedDescription) metaDescription.content = localizedDescription.dataset[lang === "es" ? "pageDescriptionEs" : "pageDescription"];
    if (ogDescription && metaDescription) ogDescription.content = metaDescription.content;
    try { localStorage.setItem(languageKey, lang); } catch (_) { /* Storage may be unavailable in private contexts. */ }
    document.dispatchEvent(new CustomEvent("portfolio:language", { detail: { language: lang } }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("[data-set-language]").forEach((button) => {
      button.addEventListener("click", () => setLanguage(button.dataset.setLanguage));
    });
    const menuToggle = document.querySelector("[data-menu-toggle]");
    const navigation = document.querySelector("[data-navigation]");
    if (menuToggle && navigation) {
      menuToggle.addEventListener("click", () => {
        const open = menuToggle.getAttribute("aria-expanded") !== "true";
        menuToggle.setAttribute("aria-expanded", String(open));
        navigation.classList.toggle("is-open", open);
      });
      navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navigation.classList.remove("is-open");
      }));
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
          menuToggle.setAttribute("aria-expanded", "false");
          navigation.classList.remove("is-open");
          menuToggle.focus();
        }
      });
    }
    const year = document.querySelector("[data-year]");
    if (year) year.textContent = String(new Date().getFullYear());
    setLanguage(savedLanguage());
  });
  window.setPortfolioLanguage = setLanguage;
})();
