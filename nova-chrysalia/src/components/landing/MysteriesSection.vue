<script setup lang="ts">
import { vReveal } from '@/directives/reveal'

const mysteries = [
  { name: 'The Lost Millennium', text: 'The Missing History of 1000-Year before Gardenia' },
  { name: 'The V Insignia', text: 'The Meaning of V Insignia' },
  { name: 'Beyond Gardenia', text: "Where will Victoria's adventure lead?" },
]
</script>

<template>
  <section id="mysteries" class="mystery-section section-screen">
    <div class="section-inner">
      <div v-reveal class="section-copy centered">
        <p class="section-kicker">BEYOND THE GARDEN · 06</p>
        <h2>Unsolved Mysteries</h2>
        <p>
          Some answers are yet to be found in Nova Chrysalia. What would Victoria's journey find
          out?
        </p>
      </div>
      <div class="mystery-grid">
        <article v-for="(mystery, index) in mysteries" :key="mystery.name" v-reveal class="mystery-card">
          <span>0{{ index + 1 }}</span>
          <h3>{{ mystery.name }}</h3>
          <p>{{ mystery.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.mystery-section {
  background: #2f3430;
  color: #eee8dd;
}

.section-kicker,
.mystery-card span {
  color: #d3a8b0;
}

.section-copy p:not(.section-kicker) {
  color: #c7c0b7;
}

.mystery-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-top: 3rem;
}

.mystery-card {
  min-height: 230px;
  padding: 2rem;
  border: 1px solid rgba(238, 232, 221, 0.16);
}

.mystery-card span {
  font-family: var(--serif);
  letter-spacing: 0.18em;
}

.mystery-card h3 {
  margin: 0.8rem 0;
  font-family: var(--serif);
  font-size: 2rem;
}

.mystery-card p {
  color: #bbb4ac;
  font-size: 0.92rem;
}

@media (max-width: 600px) {
  .mystery-grid {
    grid-template-columns: 1fr;
  }
}
</style>
