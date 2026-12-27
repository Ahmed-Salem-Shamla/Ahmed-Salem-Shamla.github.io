// Language and theme buttons. The first choice is made in index.html before the page paints.
(function () {
  var root = document.documentElement;

  function save(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private mode: keep it for this visit only */ }
  }

  // Each project opens in the visitor's language
  function syncProjectLinks() {
    document.querySelectorAll('[data-ar-href]').forEach(function (link) {
      if (!link.dataset.enHref) link.dataset.enHref = link.getAttribute('href');
      link.setAttribute('href', root.lang === 'ar' ? link.dataset.arHref : link.dataset.enHref);
    });
  }

  function setLanguage(lang) {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'أحمد سالم شملة | مشاريعي' : 'Ahmed Salem Shamla | My projects';
    syncProjectLinks();
    save('ass:language', lang);
  }

  function currentTheme() {
    if (root.dataset.theme) return root.dataset.theme;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  document.getElementById('lang-toggle').addEventListener('click', function () {
    setLanguage(root.lang === 'ar' ? 'en' : 'ar');
  });

  document.getElementById('theme-toggle').addEventListener('click', function () {
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    root.dataset.theme = next;
    save('ass:theme', next);
  });

  setLanguage(root.lang);
})();
