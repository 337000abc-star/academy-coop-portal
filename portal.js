export function resolveAppsScript(value) {
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.origin !== 'https://script.google.com' || url.username || url.password ||
        url.search || url.hash || !/^\/macros\/s\/AKfy[\w-]{25,}\/exec$/.test(url.pathname)) return null;
    return url.href;
  } catch {
    return null;
  }
}

function setupPortal() {
  const parameters = new URLSearchParams(location.hash.slice(1));
  const official = resolveAppsScript(parameters.get('site'));
  const entrances = document.getElementById('entrances');
  for (const role of ['student','staff']) {
    const link = document.getElementById(role);
    if (!official) {
      link.removeAttribute('href');
      continue;
    }
    const destination = new URL(official);
    destination.searchParams.set('portal',role);
    link.href = destination.href;
  }
  entrances.hidden = !official;
  document.getElementById('instructions').textContent = official ?
    '系統會在 Google Apps Script 開啟，請依單位授權登入。' : '請開啟承辦員提供的正式入口捷徑，以進入內部系統。';
}

if (typeof document !== 'undefined') {
  setupPortal();
  window.addEventListener('hashchange',setupPortal);
}
