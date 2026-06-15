<script setup>
import { computed } from 'vue'
import { isNumericCard } from '../utils/deck.js'

const props = defineProps({
  players: { type: Array, required: true },
})

const votes = computed(() => props.players.map((p) => p.vote).filter((v) => v != null))

const numericVotes = computed(() => votes.value.filter(isNumericCard).map(Number))

const average = computed(() => {
  if (numericVotes.value.length === 0) return null
  const sum = numericVotes.value.reduce((acc, n) => acc + n, 0)
  return Math.round((sum / numericVotes.value.length) * 10) / 10
})

const consensus = computed(
  () => numericVotes.value.length > 1 && new Set(numericVotes.value).size === 1,
)

// Vote distribution sorted by how many players picked each value.
const distribution = computed(() => {
  const counts = new Map()
  for (const vote of votes.value) {
    counts.set(vote, (counts.get(vote) ?? 0) + 1)
  }
  const max = Math.max(0, ...counts.values())
  return [...counts.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([value, count]) => ({ value, count, ratio: count / max }))
})
</script>

<template>
  <div class="results">
    <div class="results__summary">
      <div class="results__stat">
        <span class="results__label">Promedio</span>
        <span class="results__value">{{ average ?? '—' }}</span>
      </div>
      <div class="results__stat">
        <span class="results__label">Votos</span>
        <span class="results__value">{{ votes.length }}</span>
      </div>
      <div v-if="consensus" class="results__consensus">🎉 ¡Consenso!</div>
    </div>

    <ul class="results__dist">
      <li v-for="item in distribution" :key="item.value" class="results__row">
        <span class="results__chip">{{ item.value }}</span>
        <span class="results__bar">
          <span class="results__bar-fill" :style="{ width: `${item.ratio * 100}%` }"></span>
        </span>
        <span class="results__count">{{ item.count }}</span>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.results {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  width: 100%;
}

.results__summary {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-5);
  flex-wrap: wrap;
}

.results__stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.results__label {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.results__value {
  font-family: var(--font-display);
  font-size: 2rem;
  font-weight: 700;
}

.results__consensus {
  padding: var(--space-2) var(--space-4);
  border-radius: 999px;
  background: rgba(70, 192, 138, 0.15);
  color: var(--success);
  font-weight: 700;
}

.results__dist {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.results__row {
  display: grid;
  grid-template-columns: 2rem 1fr 1.5rem;
  align-items: center;
  gap: var(--space-3);
}

.results__chip {
  display: grid;
  place-items: center;
  height: 1.8rem;
  border-radius: var(--radius-sm);
  background: var(--card-bg);
  color: var(--card-text);
  font-weight: 700;
  font-size: 0.85rem;
}

.results__bar {
  height: 0.6rem;
  border-radius: 999px;
  background: var(--surface-2);
  overflow: hidden;
}

.results__bar-fill {
  display: block;
  height: 100%;
  border-radius: 999px;
  background: var(--accent);
  transition: width var(--speed) var(--ease);
}

.results__count {
  text-align: right;
  font-weight: 600;
  color: var(--text-muted);
}
</style>
