self.addEventListener('push', event => {
  let payload = {}
  try { payload = event.data ? event.data.json() : {} } catch { payload = {} }
  const notificationData = payload.data || {}
  event.waitUntil(self.registration.showNotification(payload.title || 'DAMYRA', {
    body: payload.body || 'You have a new call.',
    icon: '/favicon.svg',
    tag: notificationData.callId || 'damyra-call',
    data: notificationData,
    requireInteraction: true,
  }))
})

self.addEventListener('notificationclick', event => {
  event.notification.close()
  const data = event.notification.data || {}
  if (data.type !== 'incoming_call' || !data.conversationId || !data.callId) return
  const url = `/messages/${encodeURIComponent(data.conversationId)}?incomingCallId=${encodeURIComponent(data.callId)}&incomingMedia=${encodeURIComponent(data.media || 'audio')}`
  event.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clients => {
    const existing = clients.find(client => 'focus' in client)
    if (existing) {
      existing.navigate(url)
      return existing.focus()
    }
    return self.clients.openWindow(url)
  }))
})
