<script setup>
import { computed } from 'vue'
import PlayerSeat from './PlayerSeat.vue'

const props = defineProps({
  players: { type: Array, required: true },
  revealed: { type: Boolean, default: false },
  hostId: { type: String, default: '' },
  myId: { type: String, required: true },
  canKick: { type: Boolean, default: false },
})

defineEmits(['kick'])

// Spread the seats evenly around the ellipse that frames the felt. Starting at
// the top (-90°) keeps the layout balanced for any number of players.
const seats = computed(() =>
  props.players.map((player, i) => {
    const angle = ((-90 + (360 / props.players.length) * i) * Math.PI) / 180
    return {
      player,
      style: {
        left: `${50 + 50 * Math.cos(angle)}%`,
        top: `${50 + 50 * Math.sin(angle)}%`,
      },
    }
  }),
)
</script>

<template>
  <div class="table-wrap">
    <div class="felt">
      <div class="felt__rail"></div>
      <div class="felt__center">
        <slot name="center" />
      </div>
    </div>

    <div
      v-for="{ player, style } in seats"
      :key="player.id"
      class="table-wrap__seat"
      :style="style"
    >
      <PlayerSeat
        :player="player"
        :revealed="revealed"
        :is-me="player.id === myId"
        :is-host="player.id === hostId"
        :can-kick="canKick && player.id !== myId"
        @kick="$emit('kick', $event)"
      />
    </div>
  </div>
</template>

<style scoped>
.table-wrap {
  position: relative;
  width: min(100%, 60rem);
  aspect-ratio: 16 / 10;
  margin: 0 auto;
}

.felt {
  position: absolute;
  inset: 14% 10%;
  border-radius: 50%;
  background: radial-gradient(circle at 50% 35%, var(--felt-green) 0%, var(--felt-green-dark) 100%);
  box-shadow: inset 0 0 60px rgba(0, 0, 0, 0.55), var(--shadow-2);
}

.felt__rail {
  position: absolute;
  inset: -14px;
  border-radius: 50%;
  border: 14px solid var(--felt-rail);
  box-shadow: inset 0 2px 4px rgba(255, 255, 255, 0.15),
    0 6px 18px rgba(0, 0, 0, 0.5);
  background: linear-gradient(145deg, var(--felt-rail-light), var(--felt-rail));
  z-index: -1;
}

.felt__center {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  padding: var(--space-4);
  text-align: center;
}

.table-wrap__seat {
  position: absolute;
  transform: translate(-50%, -50%);
}

@media (max-width: 640px) {
  .table-wrap {
    aspect-ratio: 3 / 4;
  }

  .felt {
    inset: 18% 6%;
  }
}
</style>
