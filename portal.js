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
  if (!official) return;
  for (const role of ['student','staff']) {
    const destination = new URL(official);
    destination.searchParams.set('portal',role);
    document.getElementById(role).href = destination.href;
  }
  document.getElementById('entrances').hidden = false;
  document.getElementById('instructions').textContent = '系統會在 Google Apps Script 開啟，請依單位授權登入。';
}

if (typeof document !== 'undefined') setupPortal();
