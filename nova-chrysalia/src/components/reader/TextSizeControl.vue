<script setup lang="ts">
import { useTextSize } from '@/reading/textSize'

const { size, canShrink, canGrow, shrink, grow } = useTextSize()
</script>

<template>
  <div class="text-size" role="group" aria-label="Text size">
    <button type="button" aria-label="Smaller text" :disabled="!canShrink" @click="shrink">
      A−
    </button>
    <span aria-live="polite">{{ size }}%</span>
    <button type="button" aria-label="Larger text" :disabled="!canGrow" @click="grow">A+</button>
  </div>
</template>

<style scoped>
.text-size {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  color: var(--rose-deep);
  font-family: var(--serif);
}

span {
  min-width: 3rem;
  text-align: center;
}

button {
  min-width: 2.75rem;
  min-height: 2.75rem;
  border: 1px solid var(--line);
  background: rgba(255, 250, 242, 0.5);
  color: inherit;
  cursor: pointer;
  font-size: 1.1rem;
  font-weight: 600;
}

button:hover:not(:disabled) {
  background: #fffaf2;
}

button:disabled {
  cursor: default;
  opacity: 0.4;
}
</style>
