// Short, URL-friendly identifiers. crypto.randomUUID is available in every
// browser that supports ES modules, so no external dependency is needed.

/**
 * Random session code, e.g. "k3f9qz". Short enough to share, long enough to
 * avoid collisions for the small scale of a planning session.
 * @returns {string}
 */
export function createSessionId() {
  return crypto.randomUUID().replace(/-/g, '').slice(0, 6).toLowerCase()
}

/**
 * Stable per-browser player id (persisted by the caller in localStorage).
 * @returns {string}
 */
export function createPlayerId() {
  return crypto.randomUUID()
}
