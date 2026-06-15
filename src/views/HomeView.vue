<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { usePlayer } from '../composables/usePlayer.js'
import { createSession } from '../composables/useSession.js'
import { isFirebaseConfigured } from '../firebase/config.js'
import { createSessionId } from '../utils/id.js'

const router = useRouter()
const { playerId, playerName, setPlayerName } = usePlayer()

const name = ref(playerName.value)
const joinCode = ref('')
const busy = ref(false)

const canStart = computed(() => isFirebaseConfigured && name.value.trim().length > 0)

/** Accept a raw code or a full invite URL and return just the session id. */
function parseCode(input) {
  const trimmed = input.trim()
  const match = trimmed.match(/session\/([a-z0-9]+)/i)
  return (match ? match[1] : trimmed).toLowerCase()
}

async function handleCreate() {
  if (!canStart.value || busy.value) return
  busy.value = true
  setPlayerName(name.value)
  const id = createSessionId()
  try {
    await createSession(id, playerId.value)
    router.push({ name: 'session', params: { id } })
  } catch (err) {
    console.error(err)
    busy.value = false
  }
}

function handleJoin() {
  if (!canStart.value) return
  const id = parseCode(joinCode.value)
  if (!id) return
  setPlayerName(name.value)
  router.push({ name: 'session', params: { id } })
}
</script>

<template>
  <section class="home">
    <div class="home__intro">
      <h1 class="home__title">Estima en equipo, como en la mesa</h1>
      <p class="home__subtitle">
        Crea una sesión de Scrum Poker, comparte el enlace e invita hasta
        <strong>15 personas</strong>. Voten en secreto y revelen a la vez.
      </p>
    </div>

    <p v-if="!isFirebaseConfigured" class="home__warning" role="alert">
      ⚠️ Firebase no está configurado. Copia <code>.env.example</code> a
      <code>.env</code> con las claves de tu proyecto para habilitar el juego en
      tiempo real.
    </p>

    <div class="home__card">
      <label class="home__label" for="name">Tu nombre</label>
      <input
        id="name"
        v-model="name"
        class="field"
        type="text"
        maxlength="24"
        placeholder="Ej. Ana, Dev Backend…"
        autocomplete="nickname"
        @keyup.enter="handleCreate"
      />

      <button
        class="btn btn--primary home__create"
        :disabled="!canStart || busy"
        @click="handleCreate"
      >
        {{ busy ? 'Creando…' : 'Crear sesión' }}
      </button>

      <div class="home__divider"><span>o únete a una existente</span></div>

      <div class="home__join">
        <input
          v-model="joinCode"
          class="field"
          type="text"
          placeholder="Código o enlace de invitación"
          @keyup.enter="handleJoin"
        />
        <button class="btn" :disabled="!canStart || !joinCode.trim()" @click="handleJoin">
          Unirse
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.home {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: var(--space-6);
  padding: var(--space-6) var(--space-4);
  text-align: center;
}

.home__intro {
  max-width: 38rem;
}

.home__title {
  font-family: var(--font-display);
  font-size: clamp(1.8rem, 5vw, 2.8rem);
}

.home__subtitle {
  margin-top: var(--space-4);
  color: var(--text-muted);
  font-size: 1.05rem;
  line-height: 1.5;
}

.home__warning {
  max-width: 38rem;
  margin: 0;
  padding: var(--space-3) var(--space-4);
  border: 1px solid var(--accent-dark);
  border-radius: var(--radius);
  background: rgba(244, 195, 77, 0.1);
  color: var(--accent);
  font-size: 0.9rem;
}

.home__warning code {
  background: rgba(0, 0, 0, 0.3);
  padding: 0 var(--space-1);
  border-radius: var(--radius-sm);
}

.home__card {
  width: 100%;
  max-width: 26rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-6);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-2);
  text-align: left;
}

.home__label {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-muted);
}

.home__create {
  width: 100%;
}

.home__divider {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  color: var(--text-muted);
  font-size: 0.8rem;
}

.home__divider::before,
.home__divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: var(--border);
}

.home__join {
  display: flex;
  gap: var(--space-2);
}

.home__join .field {
  flex: 1;
}
</style>
