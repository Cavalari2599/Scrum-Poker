import { computed, onUnmounted, ref, watch } from 'vue'
import {
  ref as dbRef,
  onValue,
  set,
  update,
  get,
  push,
  remove,
  onDisconnect,
  serverTimestamp,
} from 'firebase/database'
import { db } from '../firebase/config.js'
import { FIBONACCI_DECK } from '../utils/deck.js'

export const MAX_PLAYERS = 15

// Realtime Database layout for a session:
//   sessions/{id}/meta    -> { hostId, revealed, deck, createdAt, currentStoryId }
//   sessions/{id}/stories -> { [storyId]: { title, order, status, estimate } }
//   sessions/{id}/players -> { [playerId]: { name, vote, joinedAt } }
const sessionPath = (id) => `sessions/${id}`
const metaPath = (id) => `${sessionPath(id)}/meta`
const storiesPath = (id) => `${sessionPath(id)}/stories`
const playersPath = (id) => `${sessionPath(id)}/players`
const playerPath = (id, playerId) => `${playersPath(id)}/${playerId}`

/**
 * Create a brand new session owned by the given player. Returns nothing; the
 * caller navigates to the session route and joins like everyone else.
 */
export async function createSession(sessionId, hostId) {
  await set(dbRef(db, metaPath(sessionId)), {
    hostId,
    revealed: false,
    deck: FIBONACCI_DECK,
    currentStoryId: null,
    createdAt: serverTimestamp(),
  })
}

/**
 * Reactive view of a single session plus the actions a player can take.
 * Subscriptions are torn down automatically when the component unmounts.
 *
 * @param {string} sessionId
 * @param {import('vue').Ref<string>} playerId
 */
export function useSession(sessionId, playerId) {
  const meta = ref(null)
  const storiesMap = ref({})
  const playersMap = ref({})
  const loading = ref(true)
  const error = ref(null)

  /** Players sorted by join order, each merged with its id. */
  const players = computed(() =>
    Object.entries(playersMap.value)
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => (a.joinedAt ?? 0) - (b.joinedAt ?? 0)),
  )

  /** All stories sorted by their backlog order, each merged with its id. */
  const stories = computed(() =>
    Object.entries(storiesMap.value)
      .map(([id, data]) => ({ id, ...data }))
      .sort((a, b) => (a.order ?? 0) - (b.order ?? 0)),
  )

  const pendingStories = computed(() => stories.value.filter((s) => s.status === 'pending'))
  const doneStories = computed(() => stories.value.filter((s) => s.status === 'done'))

  /** Story currently being estimated, or null when the backlog is idle. */
  const currentStory = computed(() => {
    const id = meta.value?.currentStoryId
    return id && storiesMap.value[id] ? { id, ...storiesMap.value[id] } : null
  })

  const exists = computed(() => meta.value !== null)
  const isHost = computed(() => meta.value?.hostId === playerId.value)
  const me = computed(() => playersMap.value[playerId.value] ?? null)
  const hasJoined = computed(() => me.value !== null)
  const isFull = computed(() => players.value.length >= MAX_PLAYERS)
  const revealed = computed(() => Boolean(meta.value?.revealed))
  const deck = computed(() => meta.value?.deck ?? FIBONACCI_DECK)

  const sessionRef = dbRef(db, sessionPath(sessionId))
  const metaRef = dbRef(db, metaPath(sessionId))
  const storiesRef = dbRef(db, storiesPath(sessionId))
  const playersRef = dbRef(db, playersPath(sessionId))

  const stopMeta = onValue(
    metaRef,
    (snap) => {
      meta.value = snap.val()
      loading.value = false
    },
    (err) => {
      error.value = err.message
      loading.value = false
    },
  )

  const stopStories = onValue(storiesRef, (snap) => {
    storiesMap.value = snap.val() ?? {}
  })

  const stopPlayers = onValue(playersRef, (snap) => {
    playersMap.value = snap.val() ?? {}
  })

  // --- Membership -----------------------------------------------------

  /**
   * Add the current player to the session. Fails if the session is full and
   * the player is not already seated.
   * @param {string} name
   */
  async function join(name) {
    const myRef = dbRef(db, playerPath(sessionId, playerId.value))
    const alreadyIn = (await get(myRef)).exists()

    if (!alreadyIn) {
      const snap = await get(playersRef)
      const count = snap.exists() ? Object.keys(snap.val()).length : 0
      if (count >= MAX_PLAYERS) {
        error.value = 'full'
        return false
      }
    }

    await set(myRef, {
      name: name.trim(),
      vote: alreadyIn ? (me.value?.vote ?? null) : null,
      joinedAt: serverTimestamp(),
    })

    refreshPresence()
    return true
  }

  /**
   * Keep the on-disconnect cleanup in sync with the table size. When I'm the
   * only player left, my disconnect wipes the entire session (so it ends once
   * everyone is gone); otherwise it only frees my own seat.
   */
  function refreshPresence() {
    if (!hasJoined.value) return
    const myRef = dbRef(db, playerPath(sessionId, playerId.value))
    if (players.value.length <= 1) {
      onDisconnect(myRef).cancel()
      onDisconnect(sessionRef).remove()
    } else {
      onDisconnect(sessionRef).cancel()
      onDisconnect(myRef).remove()
    }
  }

  // Re-arm the disconnect handler whenever the roster changes.
  watch([players, hasJoined], refreshPresence)

  /**
   * Remove the current player from the session (explicit leave). If no one is
   * left afterwards, delete the whole session so nothing lingers.
   */
  async function leave() {
    const myRef = dbRef(db, playerPath(sessionId, playerId.value))
    await onDisconnect(myRef).cancel()
    await onDisconnect(sessionRef).cancel()

    const others = players.value.filter((p) => p.id !== playerId.value)
    if (others.length === 0) {
      await remove(sessionRef)
    } else {
      await remove(myRef)
    }
  }

  /** Host only: remove another player from the table. */
  async function kick(targetId) {
    if (!isHost.value || targetId === playerId.value) return
    await remove(dbRef(db, playerPath(sessionId, targetId)))
  }

  // --- Backlog (host only) -------------------------------------------

  /**
   * Append one or more user stories to the backlog. If nothing is being
   * estimated yet, the first new story becomes the current one.
   * @param {string[]} titles
   */
  async function addStories(titles) {
    if (!isHost.value) return
    const clean = titles.map((t) => t.trim()).filter(Boolean)
    if (clean.length === 0) return

    let order = stories.value.reduce((max, s) => Math.max(max, s.order ?? 0), 0) + 1
    const newStories = {}
    const newIds = []
    for (const title of clean) {
      const id = push(storiesRef).key
      newStories[id] = { title, order: order++, status: 'pending', estimate: null }
      newIds.push(id)
    }

    const startIdle = currentStory.value === null
    await update(storiesRef, newStories)
    if (startIdle) {
      await update(metaRef, { currentStoryId: newIds[0], revealed: false })
    }
  }

  /** Host only: jump to a specific (pending) story and start a fresh round. */
  async function setCurrentStory(storyId) {
    if (!isHost.value) return
    await update(dbRef(db, sessionPath(sessionId)), clearRound({ 'meta/currentStoryId': storyId }))
  }

  /** Host only: delete a story; if it was current, move on to the next one. */
  async function removeStory(storyId) {
    if (!isHost.value) return
    const updates = { [`stories/${storyId}`]: null }
    if (meta.value?.currentStoryId === storyId) {
      const next = pendingStories.value.find((s) => s.id !== storyId)
      Object.assign(updates, clearRound({ 'meta/currentStoryId': next ? next.id : null }))
    }
    await update(dbRef(db, sessionPath(sessionId)), updates)
  }

  /**
   * Host only: lock in the agreed estimate for the current story, mark it done
   * and advance to the next pending story (clearing every vote).
   * @param {string} value
   */
  async function acceptEstimate(value) {
    if (!isHost.value || !revealed.value || !currentStory.value) return
    const current = currentStory.value
    const next = pendingStories.value.find((s) => s.id !== current.id)
    await update(
      dbRef(db, sessionPath(sessionId)),
      clearRound({
        [`stories/${current.id}/estimate`]: value,
        [`stories/${current.id}/status`]: 'done',
        'meta/currentStoryId': next ? next.id : null,
      }),
    )
  }

  // --- Voting ---------------------------------------------------------

  /** Record this player's vote (only while a story is open and not revealed). */
  async function castVote(value) {
    if (revealed.value || !hasJoined.value || !currentStory.value) return
    const current = me.value?.vote
    const next = current === value ? null : value // tapping again clears it
    await set(dbRef(db, `${playerPath(sessionId, playerId.value)}/vote`), next)
  }

  /** Host only: show every card for the current story. */
  async function reveal() {
    if (!isHost.value || !currentStory.value) return
    await update(metaRef, { revealed: true })
  }

  /** Host only: hide cards and clear all votes for a fresh round. */
  async function resetRound() {
    if (!isHost.value) return
    await update(dbRef(db, sessionPath(sessionId)), clearRound())
  }

  /**
   * Build a multi-path update that hides cards and wipes every player's vote,
   * optionally merged with extra paths (e.g. switching the current story).
   */
  function clearRound(extra = {}) {
    const updates = { 'meta/revealed': false, ...extra }
    for (const player of players.value) {
      updates[`players/${player.id}/vote`] = null
    }
    return updates
  }

  onUnmounted(() => {
    stopMeta()
    stopStories()
    stopPlayers()
  })

  return {
    // state
    meta,
    players,
    stories,
    pendingStories,
    doneStories,
    currentStory,
    loading,
    error,
    exists,
    isHost,
    me,
    hasJoined,
    isFull,
    revealed,
    deck,
    // membership
    join,
    leave,
    kick,
    // backlog
    addStories,
    setCurrentStory,
    removeStory,
    acceptEstimate,
    // voting
    castVote,
    reveal,
    resetRound,
  }
}
