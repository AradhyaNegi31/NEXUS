export function cacheCatalog(load, ttl = 180000, now = Date.now) {
  let request
  let expires = 0
  return () => {
    if (!request || now() >= expires) {
      expires = Infinity
      request = Promise.resolve().then(load).then(entries => {
        expires = now() + ttl
        return entries
      }).catch(error => {
        request = undefined
        throw error
      })
    }
    return request
  }
}
