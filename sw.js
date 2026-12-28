// かぜの日の棚：通知を受け取って出す部品。さわらなくて大丈夫です
const HOME = new URL('./', self.location.href).href;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let n = {};
  try { n = e.data.json().notification || {}; } catch {}
  e.waitUntil(Promise.all([
    self.registration.showNotification(n.title || 'かぜの日の棚', { body: n.body || '', tag: n.tag || 'tana', renotify: true, lang: 'ja', icon: 'icon.png' }),
    self.clients.matchAll({ type: 'window' }).then(L => L.forEach(c => c.postMessage('push')))
  ]));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => {
    const c = L.find(c => c.url.startsWith(HOME));
    return c ? c.focus() : self.clients.openWindow(HOME);
  }));
});
