<script setup lang="ts">
import { vReveal } from '@/directives/reveal'
</script>

<template>
  <section id="philosophy" class="philosophy-section section-screen">
    <div v-reveal class="section-inner section-copy centered">
      <p class="section-kicker">THE FLOWERS · 05</p>
      <div class="flower-words">
        <span>Bloom</span>
        <span>Wither</span>
        <span>And... Bloom again</span>
      </div>
      <p class="philosophy-line">
        The petals will never be the same.<br />
        But the soil remains.
      </p>
    </div>
  </section>
</template>

<style scoped>
.philosophy-section {
  background: #e4d6cc;
}

.flower-words {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin: 2rem 0;
  font-size: clamp(2.5rem, 6vw, 6rem);
  line-height: 1.25;
}

.flower-words span:nth-child(2) {
  color: var(--rose-deep);
}

.flower-words span:nth-child(3) {
  color: #506653;
}

.philosophy-line {
  font-family: var(--serif);
  font-size: 1.5rem;
  font-style: italic;
}
</style>
