// Apply the saved or system theme before first paint to avoid a light-mode flash
(function () {
  // Marks that scripts run, enabling scroll-reveal styles in globals.css
  document.documentElement.classList.add('js');
  try {
    // A saved choice: the `theme` cookie, shared with aydenait.com (src/lib/theme.ts), else localStorage
    var m = document.cookie.match(/(?:^|; )theme=(light|dark)(?:;|$)/);
    var saved = m ? m[1] : null;
    if (!saved) { try { saved = localStorage.getItem('theme'); } catch {} }
    var dark = saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (dark) document.documentElement.classList.add('dark');
  } catch {}
})();
