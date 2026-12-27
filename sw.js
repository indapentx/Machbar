// Retire the older app's offline routing at this Pages path. Existing browsers
// can update it on the next visit. Fresh installs do not register this file.
// Leave all stored data intact and let the browser load pages from the network.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting())
})
self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim())
})
