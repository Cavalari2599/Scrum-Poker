<script setup>
import { computed } from 'vue'
import PlayingCard from './PlayingCard.vue'

const props = defineProps({
  player: { type: Object, required: true }, // { id, name, vote }
  revealed: { type: Boolean, default: false },
  isMe: { type: Boolean, default: false },
  isHost: { type: Boolean, default: false }, // this player owns the session
  canKick: { type: Boolean, default: false }, // current user may remove others
})

defineEmits(['kick'])

const hasVoted = computed(() => props.player.vote != null)
const initial = computed(() => props.player.name?.trim().charAt(0).toUpperCase() || '?')
</script>

<template>
  <div class="seat" :class="{ 'seat--me': isMe, 'seat--voted': hasVoted }">
    <div class="seat__card">
      <PlayingCard
        v-if="hasVoted"
        :value="player.vote"
        :face-up="revealed"
        size="sm"
      />
      <div v-else class="seat__empty" aria-hidden="true"></div>
    </div>

    <div class="seat__person">
      <span class="seat__avatar" :class="{ 'seat__avatar--voted': hasVoted }">
        {{ initial }}
      </span>
      <span class="seat__name">
        <span v-if="isHost" class="seat__crown" title="Anfitrión">👑</span>
        {{ player.name }}<span v-if="isMe" class="seat__you"> (tú)</span>
      </span>
      <button
        v-if="canKick"
        class="seat__kick"
        type="button"
        :aria-label="`Expulsar a ${player.name}`"
        @click="$emit('kick', player.id)"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<style scoped>
.seat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
  width: 6rem;
}

.seat__card {
  height: 3.4rem;
  display: grid;
  place-items: center;
}

.seat__empty {
  width: 2.4rem;
  height: 3.36rem;
  border: 2px dashed rgba(255, 255, 255, 0.25);
  border-radius: var(--radius-sm);
}

.seat--voted .seat__card {
  filter: drop-shadow(0 0 6px rgba(70, 192, 138, 0.6));
}

.seat__person {
  position: relative;
  display: flex;
  align-items: center;
  gap: var(--space-2);
  max-width: 100%;
  padding: var(--space-1) var(--space-2);
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.35);
  border: 1px solid transparent;
}

.seat--me .seat__person {
  border-color: var(--accent);
}

.seat__avatar {
  display: grid;
  place-items: center;
  width: 1.6rem;
  height: 1.6rem;
  flex: none;
  border-radius: 50%;
  background: var(--surface-2);
  font-size: 0.8rem;
  font-weight: 700;
}

.seat__avatar--voted {
  background: var(--success);
  color: #08231a;
}

.seat__name {
  font-size: 0.8rem;
  font-weight: 600;
  color: var(--text-on-felt);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.seat__you {
  color: var(--accent);
}

.seat__crown {
  font-size: 0.75rem;
}

.seat__kick {
  appearance: none;
  border: none;
  background: var(--danger);
  color: #fff;
  width: 1.1rem;
  height: 1.1rem;
  border-radius: 50%;
  font-size: 0.7rem;
  line-height: 1;
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--speed);
}

.seat__person:hover .seat__kick,
.seat__kick:focus-visible {
  opacity: 1;
}
</style>
