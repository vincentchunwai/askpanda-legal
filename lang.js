(function () {
  var storageKey = "askpanda-legal-lang";
  var supported = { zh: true, en: true };

  function preferred() {
    try {
      var saved = localStorage.getItem(storageKey);
      if (saved && supported[saved]) return saved;
    } catch (e) {}
    var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "";
    return /^zh\b/i.test(nav) ? "zh" : "en";
  }

  function apply(lang, persist) {
    if (!supported[lang]) lang = "zh";
    document.documentElement.setAttribute("data-lang", lang);
    document.documentElement.setAttribute("lang", lang === "zh" ? "zh-Hant" : "en");
    var buttons = document.querySelectorAll("[data-set-lang]");
    for (var i = 0; i < buttons.length; i++) {
      var button = buttons[i];
      button.setAttribute("aria-pressed", button.getAttribute("data-set-lang") === lang ? "true" : "false");
    }
    if (persist) {
      try { localStorage.setItem(storageKey, lang); } catch (e) {}
    }
  }

  apply(preferred(), false);

  document.addEventListener("click", function (event) {
    var button = event.target.closest("[data-set-lang]");
    if (!button) return;
    apply(button.getAttribute("data-set-lang"), true);
  });
})();
