self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('push', (event) => {
    let data = { title: 'TOJI', body: 'عندك تنبيه جديد', url: '/' };
    try { data = { ...data, ...event.data.json() }; } catch {}
    event.waitUntil(
        self.registration.showNotification(data.title, {
            body: data.body,
            icon: './assets/icon-192.png',
            badge: './assets/icon-192.png',
            data: { url: data.url || '/' }
        })
    );
});
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const url = event.notification.data?.url || '/';
    event.waitUntil(
        clients.matchAll({ type: 'window' }).then((clientsList) => {
            for (const client of clientsList) {
                if (client.url.includes(url) && 'focus' in client) return client.focus();
            }
            if (clients.openWindow) return clients.openWindow(url);
        })
    );
});
