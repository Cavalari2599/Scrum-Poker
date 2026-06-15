<script setup>
import PlayingCard from './PlayingCard.vue'

defineProps({
  deck: { type: Array, required: true },
  selected: { type: [String, null], default: null },
  disabled: { type: Boolean, default: false },
})

defineEmits(['select'])
</script>

<template>
  <div class="deck" role="group" aria-label="Elige tu carta">
    <button
      v-for="value in deck"
      :key="value"
      class="deck__btn"
      type="button"
      :disabled="disabled"
      :aria-pressed="selected === value"
      @click="$emit('select', value)"
    >
      <PlayingCard :value="value" :face-up="true" size="lg" :selected="selected === value" />
    </button>
  </div>
</template>

<style scoped>
.deck {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  padding: var(--space-4) var(--space-3) var(--space-2);
}

.deck__btn {
  appearance: none;
  border: none;
  background: none;
  padding: 0 0 0.6rem;
  cursor: pointer;
  border-radius: var(--radius-sm);
}

.deck__btn:disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.deck__btn:hover:not(:disabled) :deep(.card:not(.card--selected)) {
  transform: translateY(-0.3rem);
}
</style>
