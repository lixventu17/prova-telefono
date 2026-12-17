// Il file che lavora in sottofondo: a ogni notifica ricevuta ne mostra una, subito.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  const ora = new Date().toLocaleTimeString('it-IT');
  e.waitUntil(self.registration.showNotification('Prova', { body: 'Arrivata alle ' + ora, icon: 'icona-192.png' }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  e.waitUntil(self.clients.openWindow('./'));
});
