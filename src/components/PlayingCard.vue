<script setup>
// Pure presentational card. Shows its face value when `faceUp`, otherwise the
// patterned back. The parent controls size via the `size` class.
defineProps({
  value: { type: [String, null], default: null },
  faceUp: { type: Boolean, default: false },
  size: { type: String, default: 'md' }, // 'sm' | 'md' | 'lg'
  selected: { type: Boolean, default: false },
})
</script>

<template>
  <div
    class="card"
    :class="[`card--${size}`, { 'card--up': faceUp, 'card--selected': selected }]"
  >
    <div class="card__inner">
      <div class="card__face card__face--back" aria-hidden="true"></div>
      <div class="card__face card__face--front">
        <span class="card__value">{{ value }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.card {
  --w: 3rem;
  --h: calc(var(--w) * 1.4);
  width: var(--w);
  height: var(--h);
  perspective: 600px;
  flex: none;
}

.card--sm {
  --w: 2.4rem;
}
.card--md {
  --w: 3.4rem;
}
.card--lg {
  --w: 4.6rem;
}

.card__inner {
  position: relative;
  width: 100%;
  height: 100%;
  transition: transform var(--speed) var(--ease);
  transform-style: preserve-3d;
}

.card--up .card__inner {
  transform: rotateY(180deg);
}

.card__face {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  border-radius: var(--radius-sm);
  backface-visibility: hidden;
  box-shadow: var(--shadow-card);
}

.card__face--back {
  background: var(--card-back);
  border: 2px solid rgba(255, 255, 255, 0.25);
  background-image: var(--card-back),
    repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.08) 0 6px, transparent 6px 12px);
}

.card__face--front {
  background: var(--card-bg);
  color: var(--card-text);
  border: 1px solid rgba(0, 0, 0, 0.1);
  transform: rotateY(180deg);
}

.card__value {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: calc(var(--w) * 0.42);
}

.card--selected {
  transform: translateY(-0.6rem);
}

.card--selected .card__face {
  outline: 3px solid var(--accent);
}
</style>
