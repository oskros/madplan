const OLD = /^\/madplan(\/|$)/
const moved = (href) => {
  const u = new URL(href)
  return (OLD.test(u.pathname) ? u.pathname.replace(OLD, '/madkabalen/') : '/madkabalen/') + u.search + u.hash
}

self.addEventListener('install', () => self.skipWaiting())

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      await self.clients.claim()
      const keys = await caches.keys()
      await Promise.all(keys.filter((k) => k.includes(self.registration.scope)).map((k) => caches.delete(k)))
      await self.registration.unregister()
      const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
      await Promise.all(windows.map((c) => c.navigate(moved(c.url)).catch(() => {})))
    })(),
  )
})
