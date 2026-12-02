self.addEventListener('push', (event) => {
  const data = event.data ? event.data.json() : {}
  const title = data.title ?? 'Notificación'
  const options = {
    body: data.body ?? '',
    icon: '/favicon.svg',
    data: { url: data.url ?? '/' },
    vibrate: [200, 100, 200],
    silent: false,
  }
  event.waitUntil(self.registration.showNotification(title, options))
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = event.notification.data?.url ?? '/'
  event.waitUntil(self.clients.openWindow(url))
})
