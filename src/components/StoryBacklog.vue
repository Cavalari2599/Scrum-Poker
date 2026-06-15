<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  currentStory: { type: Object, default: null },
  pendingStories: { type: Array, default: () => [] },
  doneStories: { type: Array, default: () => [] },
  isHost: { type: Boolean, default: false },
})

const emit = defineEmits(['add', 'remove', 'select'])

const draft = ref('')

// Stories waiting their turn — the current one is shown separately above.
const queue = computed(() =>
  props.pendingStories.filter((s) => s.id !== props.currentStory?.id),
)

function submit() {
  // One story per line, so a whole backlog can be pasted at once.
  const titles = draft.value.split('\n')
  if (titles.some((t) => t.trim())) {
    emit('add', titles)
    draft.value = ''
  }
}
</script>

<template>
  <aside class="backlog">
    <h3 class="backlog__title">Backlog de historias</h3>

    <form v-if="isHost" class="backlog__add" @submit.prevent="submit">
      <textarea
        v-model="draft"
        class="field backlog__input"
        rows="2"
        maxlength="500"
        placeholder="Una historia por línea…&#10;Ej. Como usuario quiero iniciar sesión"
        @keydown.enter.ctrl.prevent="submit"
        @keydown.enter.meta.prevent="submit"
      ></textarea>
      <button class="btn btn--primary backlog__btn" type="submit" :disabled="!draft.trim()">
        Agregar al backlog
      </button>
      <p class="backlog__hint">Enter = nueva línea · Ctrl/⌘ + Enter = agregar</p>
    </form>

    <!-- Currently estimating -->
    <div v-if="currentStory" class="backlog__group">
      <p class="backlog__heading">En votación</p>
      <div class="story story--current">
        <span class="story__dot" aria-hidden="true"></span>
        <span class="story__title">{{ currentStory.title }}</span>
      </div>
    </div>

    <!-- Pending queue -->
    <div v-if="queue.length" class="backlog__group">
      <p class="backlog__heading">Pendientes ({{ queue.length }})</p>
      <ul class="story-list">
        <li v-for="story in queue" :key="story.id" class="story">
          <span class="story__title">{{ story.title }}</span>
          <span v-if="isHost" class="story__actions">
            <button
              class="story__action"
              type="button"
              title="Votar esta ahora"
              @click="emit('select', story.id)"
            >
              ▶
            </button>
            <button
              class="story__action story__action--danger"
              type="button"
              title="Eliminar"
              @click="emit('remove', story.id)"
            >
              ✕
            </button>
          </span>
        </li>
      </ul>
    </div>

    <!-- Estimated -->
    <div v-if="doneStories.length" class="backlog__group">
      <p class="backlog__heading">Estimadas ({{ doneStories.length }})</p>
      <ul class="story-list">
        <li v-for="story in doneStories" :key="story.id" class="story story--done">
          <span class="story__title">{{ story.title }}</span>
          <span class="story__estimate">{{ story.estimate }}</span>
        </li>
      </ul>
    </div>

    <p
      v-if="!currentStory && !pendingStories.length && !doneStories.length"
      class="backlog__empty"
    >
      {{ isHost ? 'Agrega tu primera historia para empezar a votar.' : 'Esperando a que el anfitrión agregue historias…' }}
    </p>
  </aside>
</template>

<style scoped>
.backlog {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: var(--space-4);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  height: 100%;
}

.backlog__title {
  font-family: var(--font-display);
  font-size: 1.1rem;
}

.backlog__add {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.backlog__input {
  resize: vertical;
  font-family: inherit;
  line-height: 1.4;
}

.backlog__btn {
  width: 100%;
}

.backlog__hint {
  margin: 0;
  font-size: 0.72rem;
  color: var(--text-muted);
  text-align: center;
}

.backlog__group {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.backlog__heading {
  margin: 0;
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.story-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.story {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: var(--space-2) var(--space-3);
  border-radius: var(--radius);
  background: var(--bg-elevated);
  border: 1px solid transparent;
  font-size: 0.9rem;
}

.story--current {
  border-color: var(--accent);
  background: rgba(244, 195, 77, 0.08);
}

.story__dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--accent);
  flex: none;
  animation: pulse 1.4s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.3;
  }
}

.story__title {
  flex: 1;
  min-width: 0;
}

.story--done .story__title {
  color: var(--text-muted);
}

.story__actions {
  display: flex;
  gap: var(--space-1);
  flex: none;
}

.story__action {
  appearance: none;
  border: none;
  background: var(--surface-2);
  color: var(--text);
  width: 1.5rem;
  height: 1.5rem;
  border-radius: var(--radius-sm);
  cursor: pointer;
  font-size: 0.75rem;
  line-height: 1;
}

.story__action:hover {
  background: var(--border);
}

.story__action--danger:hover {
  background: var(--danger);
  color: #fff;
}

.story__estimate {
  display: grid;
  place-items: center;
  min-width: 1.8rem;
  height: 1.8rem;
  padding: 0 var(--space-2);
  border-radius: var(--radius-sm);
  background: var(--success);
  color: #08231a;
  font-weight: 700;
  font-size: 0.85rem;
  flex: none;
}

.backlog__empty {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.9rem;
  line-height: 1.5;
}
</style>
