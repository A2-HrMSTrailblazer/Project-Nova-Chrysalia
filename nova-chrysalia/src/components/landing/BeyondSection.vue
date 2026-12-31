<script setup lang="ts">
import { vReveal } from '@/directives/reveal'
</script>

<template>
  <section id="beyond" class="beyond-section section-screen">
    <div v-reveal class="section-inner section-copy centered">
      <p class="section-kicker">THE JOURNEY CONTINUES</p>
      <h2>Beyond Gardenia</h2>
      <p class="lead">Gardenia was only the beginning.</p>
      <div class="next-city">
        <span>NEXT</span>
        <strong>ACADEMIA</strong>
        <em>Dare to dream.</em>
      </div>
    </div>
  </section>
</template>

<style scoped>
.beyond-section {
  background: #eee8dd;
}

.next-city {
  display: inline-flex;
  flex-direction: column;
  margin-top: 2rem;
  padding: 2rem 4rem;
  border: 1px solid var(--line);
}

.next-city span {
  font-family: var(--serif);
  letter-spacing: 0.18em;
}

.next-city strong {
  font-family: var(--serif);
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 500;
  line-height: 1;
}

.next-city em {
  color: var(--rose-deep);
}

@media (max-width: 600px) {
  .next-city {
    padding: 1.5rem 1rem;
  }

  .next-city strong {
    font-size: min(3rem, 13vw);
  }
}
</style>
