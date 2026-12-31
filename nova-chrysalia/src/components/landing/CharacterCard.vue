<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { vReveal } from '@/directives/reveal'
</script>

<template>
  <section id="victoria" class="victoria-section section-screen">
    <div class="section-inner character-layout">
      <div v-reveal class="portrait-placeholder" aria-hidden="true">
        <div class="portrait-ring"></div>
        <span>V</span>
      </div>
      <div v-reveal class="section-copy">
        <p class="section-kicker">THE EINZBURG LEGACY · 03</p>
        <h2>Victoria Einzburg</h2>
        <p class="character-title">Crown Princess of Gardenia</p>
        <p>
          A young girl who has grown in the warmth of the Flower City<br />
          For her, this city is her home, her legacy,<br />
          And her memories.
        </p>
        <blockquote>“Light and Shadow dance together.”</blockquote>
        <RouterLink class="text-link" to="/journal">Read Victoria's journal →</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.victoria-section {
  background: #eee7de;
}

.character-layout {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  align-items: center;
  gap: 6vw;
}

.portrait-placeholder {
  position: relative;
  display: grid;
  place-items: center;
  width: 100%;
  max-width: 390px;
  aspect-ratio: 4 / 5;
  margin: auto;
  border: 1px solid rgba(48, 42, 40, 0.12);
  background:
    radial-gradient(circle, rgba(182, 108, 122, 0.18), transparent 45%),
    linear-gradient(145deg, #e9d8d2, #d6dfd3);
}

.portrait-placeholder > span {
  color: var(--rose-deep);
  font-family: var(--serif);
  font-size: 10rem;
  opacity: 0.72;
}

.portrait-ring {
  position: absolute;
  inset: 12%;
  border: 1px solid rgba(176, 139, 85, 0.42);
  border-radius: 50%;
}

.section-copy p.character-title {
  color: var(--rose-deep);
  font-family: var(--serif);
  font-size: 1.3rem;
}

blockquote {
  margin: 2rem 0;
  padding-left: 1.2rem;
  border-left: 2px solid var(--gold);
  font-family: var(--serif);
  font-size: 1.5rem;
  font-style: italic;
}

.text-link {
  padding-bottom: 0.2rem;
  border-bottom: 1px solid currentColor;
}

@media (max-width: 900px) {
  .character-layout {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
