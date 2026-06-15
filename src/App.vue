<script setup>
import { RouterView, RouterLink } from 'vue-router'
</script>

<template>
  <header class="app-header">
    <RouterLink to="/" class="brand">
      <span class="brand__icon" aria-hidden="true">🃏</span>
      <span class="brand__name">Scrum Poker</span>
    </RouterLink>
  </header>

  <main class="app-main">
    <RouterView />
  </main>

  <footer class="app-footer">
    <span>Planning Poker en tiempo real · estima con tu equipo</span>
  </footer>
</template>

<style scoped>
.app-header {
  display: flex;
  align-items: center;
  padding: var(--space-3) var(--space-5);
  border-bottom: 1px solid var(--border);
  background: rgba(17, 21, 28, 0.6);
  backdrop-filter: blur(6px);
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  text-decoration: none;
  color: var(--text);
}

.brand__icon {
  font-size: 1.5rem;
}

.brand__name {
  font-family: var(--font-display);
  font-size: 1.25rem;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.app-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.app-footer {
  padding: var(--space-3) var(--space-5);
  text-align: center;
  font-size: 0.8rem;
  color: var(--text-muted);
  border-top: 1px solid var(--border);
}
</style>
