// Restore the palette before the stylesheet loads, including on detail pages.
(() => {
  const key = 'pcs-2114.portfolio.theme';
  const root = document.documentElement;
  let toggle;

  function setTheme(value) {
    const night = value === 'northern-lights';
    root.dataset.theme = night ? 'northern-lights' : 'desert-atlas';
    if (toggle) {
      toggle.setAttribute('aria-checked', String(night));
      toggle.title = night ? 'Switch to Desert Atlas' : 'Switch to Northern Lights';
    }
  }

  function restore() {
    try {
      setTheme(localStorage.getItem(key));
    } catch {
      // Browsers can block storage. The switch still works on the current page.
      setTheme(root.dataset.theme);
    }
  }

  restore();
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('.theme');
    setTheme(root.dataset.theme);
    toggle.hidden = false;
    toggle.addEventListener('click', () => {
      setTheme(root.dataset.theme === 'northern-lights' ? 'desert-atlas' : 'northern-lights');
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // Keep this page's choice even when it cannot be saved.
      }
    });
  });

  window.addEventListener('pageshow', event => {
    if (event.persisted) restore();
  });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) restore();
  });
})();
