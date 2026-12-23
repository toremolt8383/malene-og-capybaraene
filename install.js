'use strict';

const installButton = document.getElementById('install-app');
const fullscreenButton = document.getElementById('fullscreen');
const installDialog = document.getElementById('install-dialog');
const appStatus = document.getElementById('app-status');
const displayMode = matchMedia('(display-mode: standalone)');
let installPrompt;

function runningAsApp() {
  return displayMode.matches || navigator.standalone === true;
}

function isAppleMobile() {
  return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function showInstallHelp() {
  const apple = isAppleMobile();
  document.getElementById('install-ios').hidden = !apple;
  document.getElementById('install-other').hidden = apple;
  if (!installDialog.open) installDialog.showModal();
}

function updateInstallButton() {
  const standalone = runningAsApp();
  installButton.hidden = standalone;
  fullscreenButton.hidden = standalone && !document.fullscreenEnabled && !document.webkitFullscreenEnabled;
}

const root = document.documentElement;
const fullscreenElement = () => document.fullscreenElement || document.webkitFullscreenElement;

function updateFullscreenButton() {
  const active = Boolean(fullscreenElement());
  root.classList.toggle('app-fullscreen', active);
  fullscreenButton.setAttribute('aria-pressed', String(active));
  fullscreenButton.textContent = active ? 'Avslutt fullskjerm' : 'Fullskjerm';
}

async function toggleFullscreen() {
  if (fullscreenElement()) {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) await exit.call(document);
    return;
  }
  const request = root.requestFullscreen || root.webkitRequestFullscreen;
  if (request && (document.fullscreenEnabled || document.webkitFullscreenEnabled)) {
    await request.call(root);
  } else if (!runningAsApp()) {
    showInstallHelp();
  }
}

window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  installPrompt = event;
});
window.addEventListener('appinstalled', () => {
  installPrompt = undefined;
  installButton.hidden = true;
  appStatus.textContent = 'Spillet er lagt til.';
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) {
    showInstallHelp();
    return;
  }
  const prompt = installPrompt;
  installPrompt = undefined;
  try {
    await prompt.prompt();
    const choice = await prompt.userChoice;
    if (choice?.outcome === 'accepted') installButton.hidden = true;
  } catch {
    showInstallHelp();
  }
});
fullscreenButton.addEventListener('click', () => toggleFullscreen().catch(showInstallHelp));
document.addEventListener('fullscreenchange', updateFullscreenButton);
document.addEventListener('webkitfullscreenchange', updateFullscreenButton);
displayMode.addEventListener?.('change', updateInstallButton);
updateInstallButton();
updateFullscreenButton();

if ('serviceWorker' in navigator && ['https:', 'http:'].includes(location.protocol)) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
