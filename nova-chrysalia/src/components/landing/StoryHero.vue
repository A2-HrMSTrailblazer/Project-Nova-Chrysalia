<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { vReveal } from '@/directives/reveal'
</script>

<template>
  <section id="hero" class="hero section-screen">
    <div class="hero-glow"></div>
    <div v-reveal class="hero-content">
      <p class="eyebrow">NOVA CHRYSALIA</p>
      <h1>The Flower City<br />of<br /><span>Gardenia</span></h1>
      <p class="hero-intro">The First Flower of Nova Chrysalia</p>
      <RouterLink class="primary-button" to="/#beginning">To Gardenia <span>↓</span></RouterLink>
    </div>
    <div class="scroll-cue">SCROLL TO ENTER</div>
  </section>
</template>

<style scoped>
.hero {
  overflow: hidden;
  text-align: center;
  background:
    radial-gradient(circle at 50% 42%, rgba(182, 108, 122, 0.16), transparent 28%),
    linear-gradient(145deg, #f6efe5, #e8ddd1);
}

.hero-glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 70vw;
  height: 70vw;
  max-width: 700px;
  max-height: 700px;
  border: 1px solid rgba(176, 139, 85, 0.22);
  border-radius: 50%;
  transform: translate(-50%, -50%);
}

.hero-content {
  position: relative;
  z-index: 2;
  margin: auto;
}

.eyebrow {
  margin-bottom: 1.5rem;
  color: var(--rose-deep);
  font-family: var(--serif);
  letter-spacing: 0.18em;
}

h1 {
  font-size: clamp(3rem, 9vw, 7.5rem);
  font-weight: 400;
  line-height: 1.1;
}

h1 span {
  font-family: var(--serif);
  font-style: italic;
  letter-spacing: 0.04em;
}

.hero-intro {
  max-width: 620px;
  margin: 1.5rem auto 2rem;
  color: var(--muted);
}

.scroll-cue {
  position: absolute;
  bottom: 1.8rem;
  left: 50%;
  font-family: var(--serif);
  font-size: 0.72rem;
  letter-spacing: 0.18em;
  opacity: 0.55;
  transform: translateX(-50%);
}

@media (max-width: 600px) {
  h1 {
    font-size: clamp(2.7rem, 15vw, 5rem);
  }
}
</style>
