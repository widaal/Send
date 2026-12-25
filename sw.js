self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('notificationclick', e => {
  const n = e.notification, id = n.data && n.data.id;
  const text = e.action === 'reply' ? (e.reply || '').trim() : '';
  n.close();
  e.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(async list => {
    const app = list[0];
    if(!app) return self.clients.openWindow('./');
    if(text) app.postMessage({type: 'senda-reply', id, text});
    else { await app.focus(); app.postMessage({type: 'senda-open', id}); }
  }));
});
