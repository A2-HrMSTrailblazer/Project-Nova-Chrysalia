<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'

interface Petal {
  id: number
  style: Record<string, string>
}

const petals = ref<Petal[]>([])
let nextId = 0
let timer: number | undefined

function addPetal() {
  // Background tabs pause animations, so petals would pile up there.
  if (document.hidden || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  petals.value.push({
    id: nextId++,
    style: {
      left: `${Math.random() * 100}%`,
      opacity: `${0.15 + Math.random() * 0.35}`,
      animationDuration: `${7 + Math.random() * 6}s`,
      '--drift': `${(Math.random() - 0.5) * 220}px`,
    },
  })
}

function removePetal(id: number) {
  petals.value = petals.value.filter(petal => petal.id !== id)
}

onMounted(() => {
  timer = window.setInterval(addPetal, 1700)
})
onUnmounted(() => window.clearInterval(timer))
</script>

<template>
  <div class="petal-layer" aria-hidden="true">
    <span
      v-for="petal in petals"
      :key="petal.id"
      class="petal"
      :style="petal.style"
      @animationend="removePetal(petal.id)"
    ></span>
  </div>
</template>

<style scoped>
.petal-layer {
  position: fixed;
  inset: 0;
  z-index: 90;
  overflow: hidden;
  pointer-events: none;
}

.petal {
  position: absolute;
  top: -20px;
  width: 9px;
  height: 13px;
  border-radius: 70% 30% 70% 30%;
  background: rgba(182, 108, 122, 0.34);
  animation: fall linear forwards;
}

@keyframes fall {
  to {
    transform: translate3d(var(--drift), 110vh, 0) rotate(540deg);
    opacity: 0;
  }
}
</style>
