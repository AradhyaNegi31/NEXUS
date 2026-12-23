export function cacheCatalog<T>(load: () => Promise<T>, ttl = 180000, now = Date.now) {
  let request: Promise<T> | undefined
  let expires = 0
  return () => {
    if (!request || now() >= expires) {
      expires = Infinity
      request = Promise.resolve()
        .then(load)
        .then((entries) => {
          expires = now() + ttl
          return entries
        })
        .catch((error) => {
          request = undefined
          throw error
        })
    }
    return request
  }
}
