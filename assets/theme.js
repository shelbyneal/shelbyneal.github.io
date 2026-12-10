/* A local preference only; no network calls or cookies. Runs before CSS. */
(() => {
  const key = 'shelby-portfolio-theme';
  const root = document.documentElement;
  const media = window.matchMedia('(prefers-color-scheme: light)');
  const valid = value => value === 'light' || value === 'dark' ? value : null;
  let chosen = null;
  try { chosen = valid(window.localStorage.getItem(key)); } catch {}
  let toggle, label, status;
  const apply = () => {
    const theme = chosen || (media.matches ? 'light' : 'dark');
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f6f8fc' : '#111b30');
    if (toggle) {
      const next = theme === 'light' ? 'dark' : 'light';
      label.textContent = next === 'light' ? 'Light' : 'Dark';
      toggle.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    }
    return theme;
  };
  apply();
  media.addEventListener('change', () => { if (!chosen) apply(); });
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) {
      chosen = event.key === null ? null : valid(event.newValue);
      apply();
    }
  });
  document.addEventListener('DOMContentLoaded', () => {
    toggle = document.querySelector('[data-theme-toggle]');
    if (!toggle) return;
    label = toggle.querySelector('[data-theme-label]');
    status = document.querySelector('[data-theme-status]');
    apply();
    toggle.addEventListener('click', () => {
      chosen = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { window.localStorage.setItem(key, chosen); } catch {}
      const theme = apply();
      if (status) status.textContent = (theme === 'light' ? 'Light' : 'Dark') + ' theme enabled.';
    });
    toggle.hidden = false;
  }, { once: true });
})();
