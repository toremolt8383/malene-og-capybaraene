'use strict';

const usageUrl = 'https://malene-capybaraene-spillokter.toremolt.chatgpt.site/usage';
const usagePreferenceKey = 'malene-share-usage';
const usageGuestKey = 'malene-usage-guest';
const usageIdle = 30 * 60 * 1000;
let shareUsage = true;
let usageGuest;
let usageSession;
let usageTimer;

try {
  shareUsage = localStorage.getItem(usagePreferenceKey) !== 'off';
  usageGuest = localStorage.getItem(usageGuestKey);
} catch {
  // Games can still be played when storage is unavailable.
}

function startUsageSession() {
  if (!shareUsage || !crypto.randomUUID) return;
  const previous = usageSession;
  if (!usageGuest) {
    usageGuest = crypto.randomUUID();
    try { localStorage.setItem(usageGuestKey, usageGuest); }
    catch { /* Use a temporary browser identifier. */ }
  }
  if (!previous || Date.now() - previous.lastPlayed > usageIdle) {
    if (previous) flushUsage(true);
    usageSession = { id: crypto.randomUUID(), lastPlayed: Date.now(), progress: {}, revision: 1, sent: 0, inFlight: false };
    flushUsage();
  }
}

function recordUsageProgress(world, percent) {
  if (!shareUsage || !usageSession) return;
  const session = usageSession;
  session.lastPlayed = Date.now();
  if (percent <= (session.progress[world] ?? -1)) return;
  session.progress[world] = percent;
  session.revision++;
  queueUsage();
}

function queueUsage() {
  if (usageTimer) return;
  usageTimer = setTimeout(() => {
    usageTimer = undefined;
    flushUsage();
  }, 15000);
}

async function flushUsage(keepalive = false) {
  const session = usageSession;
  if (!shareUsage || !session || session.sent === session.revision || (session.inFlight && !keepalive)) return;
  if (!keepalive) session.inFlight = true;
  const revision = session.revision;
  try {
    const response = await fetch(usageUrl, {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({guest: usageGuest, session: session.id, progress: session.progress}),
      keepalive,
      signal: keepalive ? undefined : AbortSignal.timeout(8000),
    });
    if (response.ok) session.sent = Math.max(session.sent, revision);
  } catch {
    // A network failure must not interrupt gameplay.
  } finally {
    if (!keepalive) session.inFlight = false;
    if (shareUsage && usageSession === session && session.sent < session.revision && !document.hidden) queueUsage();
  }
}

const shareUsageControl = document.getElementById('share-usage');
shareUsageControl.checked = shareUsage;
shareUsageControl.addEventListener('change', () => {
  shareUsage = shareUsageControl.checked;
  try {
    localStorage.setItem(usagePreferenceKey, shareUsage ? 'on' : 'off');
    if (!shareUsage) localStorage.removeItem(usageGuestKey);
  } catch { /* Keep the current session preference. */ }
  if (!shareUsage) {
    clearTimeout(usageTimer);
    usageTimer = undefined;
    usageSession = undefined;
    usageGuest = undefined;
  }
});
window.addEventListener('online', () => flushUsage());
window.addEventListener('pagehide', () => flushUsage(true));
document.addEventListener('visibilitychange', () => {
  if (document.hidden) flushUsage(true);
});
