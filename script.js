(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const supportedLanguages = CONFIG.language.available.filter(
    code => Object.prototype.hasOwnProperty.call(CONFIG.translations, code)
  );

  const state = {
    language: CONFIG.language.default,
    mode: CONFIG.appearance.defaultMode,
    scheme: CONFIG.appearance.defaultScheme
  };

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[char]);
  }

  function safeUrl(value, allowMailto = false) {
    try {
      const url = new URL(String(value), window.location.href);
      const allowed = allowMailto
        ? ["http:", "https:", "mailto:"]
        : ["http:", "https:"];
      return allowed.includes(url.protocol) ? url.href : "#";
    } catch {
      return "#";
    }
  }

  function t(key) {
    return CONFIG.translations[state.language]?.[key]
      ?? CONFIG.translations[CONFIG.language.default]?.[key]
      ?? key;
  }

  function loadSettings() {
    if (!CONFIG.options.savePreferences) return;

    try {
      const saved = JSON.parse(localStorage.getItem("cyber-settings") || "null");
      if (!saved || typeof saved !== "object") return;

      if (supportedLanguages.includes(saved.language)) state.language = saved.language;
      if (CONFIG.appearance.modes[saved.mode]) state.mode = saved.mode;
      if (CONFIG.appearance.schemes[saved.scheme]) state.scheme = saved.scheme;
    } catch {
      localStorage.removeItem("cyber-settings");
    }
  }

  function saveSettings() {
    if (!CONFIG.options.savePreferences) return;
    try {
      localStorage.setItem("cyber-settings", JSON.stringify(state));
    } catch {
      // Сайт продолжает работать, даже если хранилище браузера недоступно.
    }
  }

  function applyTheme() {
    const theme = CONFIG.appearance.modes[state.mode];
    const root = document.documentElement;
    root.style.setProperty("--background", theme.background);
    root.style.setProperty("--surface", theme.surface);
    root.style.setProperty("--text", theme.text);
    root.style.setProperty("--muted", theme.muted);
    root.style.setProperty("--border", theme.border);
    document.body.dataset.theme = state.mode;

    const toggle = $("#themeToggle");
    toggle.textContent = state.mode === "dark" ? "☀" : "☾";
    toggle.setAttribute("aria-label", state.mode === "dark"
      ? "Переключить на светлую тему"
      : "Переключить на тёмную тему");

    document.querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme.background);
  }

  function applyScheme() {
    const scheme = CONFIG.appearance.schemes[state.scheme];
    const root = document.documentElement;
    root.style.setProperty("--primary", scheme.primary);
    root.style.setProperty("--secondary", scheme.secondary);
    root.style.setProperty("--glow", scheme.glow);
    $("#schemeSelect").value = state.scheme;
  }

  function applyLanguage() {
    document.documentElement.lang = state.language;
    $("#languageSelect").value = state.language;
    document.querySelectorAll("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      if (t(key)) element.textContent = t(key);
    });
    renderAll();
  }

  function renderHero() {
    const section = $("#hero");
    if (!CONFIG.sections.hero) { section.hidden = true; return; }
    section.hidden = false;
    const profile = CONFIG.profile;
    section.innerHTML = `
      <div class="container hero">
        <div class="hero-content reveal">
          <img class="avatar" src="${escapeHTML(profile.avatar)}" alt="${escapeHTML(profile.name)}" onerror="this.hidden=true">
          ${profile.status ? `<div class="status">${escapeHTML(t("status"))}</div>` : ""}
          <p>${escapeHTML(t("greeting"))}</p>
          <h1>${escapeHTML(profile.name)}<span>.</span></h1>
          <h2>${escapeHTML(t("role"))}</h2>
          <p class="hero-description">${escapeHTML(t("description"))}</p>
          <a class="primary-btn" href="#contacts">${escapeHTML(t("button"))}</a>
        </div>
      </div>`;
  }

  function renderAbout() {
    const section = $("#about");
    if (!CONFIG.sections.about) { section.hidden = true; return; }
    section.hidden = false;
    section.innerHTML = `
      <div class="container reveal">
        <h2>${escapeHTML(t("about"))}</h2>
        <p>${escapeHTML(t("aboutText"))}</p>
        <p>📍 ${escapeHTML(CONFIG.profile.location)}</p>
      </div>`;
  }

  function renderSkills() {
    const section = $("#skills");
    if (!CONFIG.sections.skills) { section.hidden = true; return; }
    section.hidden = false;
    section.innerHTML = `
      <div class="container reveal">
        <h2>${escapeHTML(t("skillsTitle"))}</h2>
        <div>${CONFIG.skills.map(skill =>
          `<span class="skill">${escapeHTML(skill)}</span>`
        ).join("")}</div>
      </div>`;
  }

  function renderProjects() {
    const section = $("#projects");
    if (!CONFIG.sections.projects) { section.hidden = true; return; }
    section.hidden = false;
    section.innerHTML = `
      <div class="container reveal">
        <h2>${escapeHTML(t("projectsTitle"))}</h2>
        <div class="grid">
          ${CONFIG.projects.map(project => `
            <article class="card">
              <img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.title)}" loading="lazy" onerror="this.hidden=true">
              <h3>${escapeHTML(project.title)}</h3>
              <p>${escapeHTML(project.description)}</p>
              <a class="primary-btn" href="${escapeHTML(safeUrl(project.url))}"
                 target="_blank" rel="noopener noreferrer">${escapeHTML(t("viewProject"))}</a>
            </article>`).join("")}
        </div>
      </div>`;
  }

  function renderContacts() {
    const section = $("#contacts");
    if (!CONFIG.sections.contacts) { section.hidden = true; return; }
    section.hidden = false;

    const contacts = CONFIG.contacts;
    const links = [
      { name: "Email", url: contacts.email ? `mailto:${contacts.email}` : "", mail: true },
      { name: "Telegram", url: contacts.telegram },
      { name: "GitHub", url: contacts.github }
    ].filter(item => item.url);

    section.innerHTML = `
      <div class="container reveal">
        <h2>${escapeHTML(t("contactsTitle"))}</h2>
        <div class="grid">
          ${links.map(item => `
            <a class="contact-link" href="${escapeHTML(safeUrl(item.url, item.mail))}"
               ${item.mail ? "" : 'target="_blank" rel="noopener noreferrer"'}>
              ${escapeHTML(item.name)} →
            </a>`).join("")}
        </div>
      </div>`;
  }

  function renderFooter() {
    const footer = $("#footer");
    footer.hidden = !CONFIG.sections.footer;
    footer.textContent = `© ${new Date().getFullYear()} ${CONFIG.profile.name}. ${t("footer")}`;
  }

  let observer = null;
  function initAnimations() {
    if (observer) observer.disconnect();

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const enabled = CONFIG.animations.enabled && CONFIG.animations.reveal && !reducedMotion;
    document.body.dataset.animations = String(enabled);
    document.body.dataset.hover = String(CONFIG.animations.enabled && CONFIG.animations.hover);
    document.body.dataset.glow = String(CONFIG.animations.enabled && CONFIG.animations.backgroundGlow);

    const elements = document.querySelectorAll(".reveal");
    if (!enabled || !("IntersectionObserver" in window)) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }

    observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    elements.forEach(element => observer.observe(element));
  }

  function initControls() {
    $("#themeToggle").addEventListener("click", () => {
      state.mode = state.mode === "dark" ? "light" : "dark";
      applyTheme();
      saveSettings();
    });

    $("#schemeSelect").addEventListener("change", event => {
      if (!CONFIG.appearance.schemes[event.target.value]) return;
      state.scheme = event.target.value;
      applyScheme();
      saveSettings();
    });

    $("#languageSelect").addEventListener("change", event => {
      if (!supportedLanguages.includes(event.target.value)) return;
      state.language = event.target.value;
      applyLanguage();
      initAnimations();
      saveSettings();
    });
  }

  function initMobileMenu() {
    const toggle = $("#menuToggle");
    const navigation = $("#navigation");

    if (!CONFIG.options.mobileMenu) {
      toggle.hidden = true;
      navigation.classList.add("open");
      return;
    }

    toggle.addEventListener("click", () => {
      const opened = navigation.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.textContent = opened ? "✕" : "☰";
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      });
    });
  }

  function initScrollTop() {
    const button = $("#scrollTop");
    if (!CONFIG.options.scrollTop) { button.hidden = true; return; }

    window.addEventListener("scroll", () => {
      button.classList.toggle("visible", window.scrollY > 400);
    }, { passive: true });

    button.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto" : "smooth"
      });
    });
  }

  function renderAll() {
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderContacts();
    renderFooter();
    initAnimations();
  }

  function init() {
    if (!supportedLanguages.includes(state.language)) {
      state.language = supportedLanguages[0] || "ru";
    }
    loadSettings();
    document.title = CONFIG.site.title;
    applyTheme();
    applyScheme();
    applyLanguage();
    initControls();
    initMobileMenu();
    initScrollTop();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
