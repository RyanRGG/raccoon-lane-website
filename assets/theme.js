(() => {
  const root = document.documentElement;
  const key = 'site-theme';
  function restore() {
    try {
      root.dataset.theme = localStorage.getItem(key) === 'dark' ? 'dark' : 'light';
    } catch {
      // Storage may be blocked. Keep the current page's selection.
    }
  }
  restore();

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.querySelector('[data-theme-toggle]');
    if (!button) return;
    button.innerHTML = `
      <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
           stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path class="moon" d="M20.5 14A9 9 0 0 1 10 3.5 9 9 0 1 0 20.5 14Z"/>
        <g class="sun"><circle cx="12" cy="12" r="4"/>
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>
        </g>
      </svg>`;
    function update() {
      const dark = root.dataset.theme === 'dark';
      button.setAttribute('aria-pressed', String(dark));
      button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    }
    update();
    button.hidden = false;
    button.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      update();
      try {
        localStorage.setItem(key, root.dataset.theme);
      } catch {
        // The switch still works without persistence.
      }
    });
    function sync() {
      restore();
      update();
    }
    window.addEventListener('storage', event => {
      if (event.key === key || event.key === null) sync();
    });
    window.addEventListener('pageshow', event => {
      if (event.persisted) sync();
    });
  });
})();