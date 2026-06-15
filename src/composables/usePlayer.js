import { ref } from 'vue'
import { createPlayerId } from '../utils/id.js'

const PLAYER_ID_KEY = 'scrum-poker:playerId'
const PLAYER_NAME_KEY = 'scrum-poker:playerName'

// A single browser is always the same player across sessions and reloads, so
// this identity is created once and shared (module-level singletons).
const playerId = ref(loadPlayerId())
const playerName = ref(localStorage.getItem(PLAYER_NAME_KEY) ?? '')

function loadPlayerId() {
  let id = localStorage.getItem(PLAYER_ID_KEY)
  if (!id) {
    id = createPlayerId()
    localStorage.setItem(PLAYER_ID_KEY, id)
  }
  return id
}

function setPlayerName(name) {
  playerName.value = name.trim()
  localStorage.setItem(PLAYER_NAME_KEY, playerName.value)
}

/**
 * Persistent per-browser player identity. The id never changes; the display
 * name is editable and remembered for the next visit.
 */
export function usePlayer() {
  return { playerId, playerName, setPlayerName }
}
