<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  sessionId: { type: String, required: true },
})

// Full shareable URL, base-path aware so it works both locally and on GitHub
// Pages (e.g. https://user.github.io/scrum-poker/#/session/abc123).
const inviteUrl = computed(
  () => `${location.origin}${import.meta.env.BASE_URL}#/session/${props.sessionId}`,
)

const copied = ref(false)

async function copy() {
  try {
    await navigator.clipboard.writeText(inviteUrl.value)
  } catch {
    // Fallback for browsers/contexts without the async clipboard API.
    const input = document.createElement('input')
    input.value = inviteUrl.value
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    input.remove()
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 1800)
}
</script>

<template>
  <div class="invite">
    <span class="invite__code" :title="inviteUrl">
      Código: <strong>{{ sessionId }}</strong>
    </span>
    <button class="btn btn--ghost invite__btn" type="button" @click="copy">
      {{ copied ? '✓ Copiado' : '🔗 Copiar invitación' }}
    </button>
  </div>
</template>

<style scoped>
.invite {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.invite__code {
  font-size: 0.9rem;
  color: var(--text-muted);
}

.invite__code strong {
  color: var(--text);
  font-family: var(--font-display);
  letter-spacing: 0.05em;
}

.invite__btn {
  padding: var(--space-2) var(--space-3);
  font-size: 0.85rem;
}
</style>
