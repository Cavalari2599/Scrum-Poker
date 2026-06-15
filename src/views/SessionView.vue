<script setup>
import { computed, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayer } from '../composables/usePlayer.js'
import { useSession, MAX_PLAYERS } from '../composables/useSession.js'
import { isFirebaseConfigured } from '../firebase/config.js'
import { isNumericCard } from '../utils/deck.js'
import PokerTable from '../components/PokerTable.vue'
import CardDeck from '../components/CardDeck.vue'
import ResultsPanel from '../components/ResultsPanel.vue'
import InviteBar from '../components/InviteBar.vue'
import StoryBacklog from '../components/StoryBacklog.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const router = useRouter()
const { playerId, playerName, setPlayerName } = usePlayer()
const {
  meta,
  players,
  pendingStories,
  doneStories,
  currentStory,
  loading,
  error,
  exists,
  isHost,
  me,
  hasJoined,
  revealed,
  deck,
  join,
  leave,
  kick,
  addStories,
  setCurrentStory,
  removeStory,
  acceptEstimate,
  castVote,
  reveal,
  resetRound,
} = useSession(props.id, playerId)

// --- Join flow -------------------------------------------------------
const nameDraft = ref(playerName.value)
const joining = ref(false)

async function submitJoin() {
  const name = nameDraft.value.trim()
  if (!name || joining.value) return
  joining.value = true
  setPlayerName(name)
  await join(name)
  joining.value = false
}

// Auto-join once the session has loaded and we already know the player's name.
watch(
  [loading, exists, hasJoined],
  ([isLoading, sessionExists, joined]) => {
    if (!isLoading && sessionExists && !joined && playerName.value && !joining.value) {
      submitJoin()
    }
  },
  { immediate: true },
)

const showJoinForm = computed(
  () => !loading.value && exists.value && !hasJoined.value && error.value !== 'full',
)

// --- Voting / results -----------------------------------------------
const votedCount = computed(() => players.value.filter((p) => p.vote != null).length)
const everyoneVoted = computed(
  () => players.value.length > 0 && votedCount.value === players.value.length,
)
const myVote = computed(() => me.value?.vote ?? null)

// Most frequent numeric vote — the suggested estimate to accept.
const suggestedEstimate = computed(() => {
  const counts = new Map()
  for (const vote of players.value.map((p) => p.vote).filter(isNumericCard)) {
    counts.set(vote, (counts.get(vote) ?? 0) + 1)
  }
  let best = null
  let bestCount = 0
  for (const [value, count] of counts) {
    if (count > bestCount) {
      best = value
      bestCount = count
    }
  }
  return best
})

// What the host will lock in; defaults to the suggestion when cards flip.
const acceptChoice = ref(null)
watch(revealed, (isRevealed) => {
  if (isRevealed) acceptChoice.value = suggestedEstimate.value ?? deck.value.find(isNumericCard)
})

function handleLeave() {
  leave()
  router.push({ name: 'home' })
}
</script>

<template>
  <section class="session">
    <!-- Firebase missing -->
    <div v-if="!isFirebaseConfigured" class="notice">
      <h2>Falta configurar Firebase</h2>
      <p>El modo en tiempo real necesita las claves del proyecto. Revisa el README.</p>
      <RouterLink class="btn" to="/">Volver al inicio</RouterLink>
    </div>

    <!-- Loading -->
    <div v-else-if="loading" class="notice">
      <div class="spinner" aria-hidden="true"></div>
      <p>Cargando sesión…</p>
    </div>

    <!-- Session not found -->
    <div v-else-if="!exists" class="notice">
      <h2>Sesión no encontrada</h2>
      <p>El código <strong>{{ id }}</strong> no existe o ya terminó.</p>
      <RouterLink class="btn btn--primary" to="/">Crear una nueva</RouterLink>
    </div>

    <!-- Table full -->
    <div v-else-if="error === 'full'" class="notice">
      <h2>Mesa completa</h2>
      <p>Esta sesión ya tiene el máximo de {{ MAX_PLAYERS }} jugadores.</p>
      <RouterLink class="btn" to="/">Volver al inicio</RouterLink>
    </div>

    <!-- Join form -->
    <div v-else-if="showJoinForm" class="notice">
      <h2>Únete a la mesa</h2>
      <p>Sesión <strong>{{ id }}</strong></p>
      <div class="notice__join">
        <input
          v-model="nameDraft"
          class="field"
          type="text"
          maxlength="24"
          placeholder="Tu nombre"
          @keyup.enter="submitJoin"
        />
        <button class="btn btn--primary" :disabled="!nameDraft.trim() || joining" @click="submitJoin">
          {{ joining ? 'Entrando…' : 'Entrar' }}
        </button>
      </div>
    </div>

    <!-- Active session -->
    <template v-else>
      <div class="session__bar">
        <h2 class="session__story">
          {{ currentStory ? currentStory.title : 'Sin historia en votación' }}
        </h2>
        <div class="session__actions">
          <InviteBar :session-id="id" />
          <button class="btn btn--ghost session__leave" @click="handleLeave">Salir</button>
        </div>
      </div>

      <div class="session__main">
        <div class="session__table-col">
          <PokerTable
            :players="players"
            :revealed="revealed"
            :host-id="meta.hostId"
            :my-id="playerId"
            :can-kick="isHost"
            @kick="kick"
          >
            <template #center>
              <ResultsPanel v-if="revealed" :players="players" />

              <div v-else-if="!currentStory" class="center-status">
                <p class="center-status__text">Sin historia activa</p>
                <p class="center-status__hint">
                  {{ isHost ? 'Agrega una historia en el backlog →' : 'Esperando al anfitrión…' }}
                </p>
              </div>

              <div v-else class="center-status">
                <p class="center-status__text">{{ votedCount }} / {{ players.length }} han votado</p>
                <button
                  v-if="isHost"
                  class="btn btn--primary"
                  :disabled="votedCount === 0"
                  @click="reveal"
                >
                  Revelar cartas
                </button>
                <p v-else class="center-status__hint">
                  {{ everyoneVoted ? 'Esperando al anfitrión…' : 'Vota tu carta 👇' }}
                </p>
              </div>
            </template>
          </PokerTable>

          <div class="session__footer">
            <!-- Host: accept the estimate once cards are revealed -->
            <div v-if="revealed && isHost" class="accept">
              <label class="accept__label" for="estimate">Puntaje final</label>
              <select id="estimate" v-model="acceptChoice" class="field accept__select">
                <option v-for="value in deck" :key="value" :value="value">{{ value }}</option>
              </select>
              <button class="btn btn--primary" @click="acceptEstimate(acceptChoice)">
                ✓ Aceptar y siguiente
              </button>
              <button class="btn btn--ghost" @click="resetRound">↻ Re-votar</button>
            </div>

            <!-- Non-host: waiting for the host to accept -->
            <p v-else-if="revealed" class="session__waiting">
              Esperando a que el anfitrión confirme el puntaje…
            </p>

            <!-- Open round: everyone votes -->
            <CardDeck
              v-else
              :deck="deck"
              :selected="myVote"
              :disabled="!currentStory"
              @select="castVote"
            />
          </div>
        </div>

        <StoryBacklog
          class="session__side"
          :current-story="currentStory"
          :pending-stories="pendingStories"
          :done-stories="doneStories"
          :is-host="isHost"
          @add="addStories"
          @remove="removeStory"
          @select="setCurrentStory"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.session {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 80rem;
  margin: 0 auto;
  padding: var(--space-4);
  gap: var(--space-4);
}

/* Notices (loading / errors / join) */
.notice {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-4);
  text-align: center;
}

.notice__join {
  display: flex;
  gap: var(--space-2);
  width: min(100%, 22rem);
}

.notice__join .field {
  flex: 1;
}

.spinner {
  width: 2.5rem;
  height: 2.5rem;
  border: 3px solid var(--border);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

/* Top bar */
.session__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.session__story {
  flex: 1;
  min-width: 14rem;
  font-family: var(--font-display);
  font-size: 1.3rem;
}

.session__actions {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

/* Main: table + backlog side by side */
.session__main {
  flex: 1;
  display: flex;
  gap: var(--space-5);
  align-items: stretch;
}

.session__table-col {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
}

.session__side {
  width: 20rem;
  flex: none;
}

/* Center of table */
.center-status {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  color: var(--text-on-felt);
}

.center-status__text {
  margin: 0;
  font-weight: 700;
  font-size: 1.1rem;
}

.center-status__hint {
  margin: 0;
  color: rgba(234, 243, 238, 0.75);
  font-size: 0.9rem;
}

/* Footer hand / accept controls */
.session__footer {
  display: flex;
  justify-content: center;
  min-height: 7rem;
  align-items: center;
}

.accept {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
  justify-content: center;
}

.accept__label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
}

.accept__select {
  width: auto;
  min-width: 4.5rem;
}

.session__waiting {
  margin: 0;
  color: var(--text-muted);
}

@media (max-width: 960px) {
  .session__main {
    flex-direction: column;
  }

  .session__side {
    width: 100%;
  }
}
</style>
