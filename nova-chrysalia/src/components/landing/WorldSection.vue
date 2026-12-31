<script setup lang="ts">
import { vReveal } from '@/directives/reveal'

const places = [
  { kind: 'RIVER', name: 'Edelweiss', text: 'The Lifeline of Gardenia' },
  { kind: 'LAKE', name: 'Lunar Lake', text: 'The Embrace of the Moon' },
  { kind: 'PALACE', name: 'House of Gardenia', text: 'The Palace of Einzburg Family' },
  { kind: 'TRADITION', name: 'Flower Festival', text: 'A Ritual to Honor the Passed Aways' },
]
</script>

<template>
  <section id="beginning" class="section-screen">
    <div class="section-inner two-column">
      <div v-reveal class="section-copy">
        <p class="section-kicker">THE FIRST BLOOM · 01</p>
        <h2>The First Flower</h2>
        <p>
          The Great Cataclysm brought the Previous Civilization to an end. A thousand years later,
          Gardenia became the beginning of a new age of humanity.
        </p>
        <p>
          Queen Sofia Einzburg founded the city, and the Einzburg lineage would remain woven into
          its history for generations.
        </p>
      </div>
      <div v-reveal class="timeline-card">
        <span>THE LOST MILLENNIUM</span>
        <strong>1000</strong>
        <p>Unrecorded History of Millennium</p>
        <small>What happened here?</small>
      </div>
    </div>
  </section>

  <section id="city" class="city-section section-screen">
    <div class="section-inner">
      <div v-reveal class="section-copy centered">
        <p class="section-kicker">Gardenia · 02</p>
        <h2>The City Among the Flowers</h2>
        <p>
          Located between the Edelweiss River and Lunar Lake, Gardenia is the foundation of the
          renewed civilization.
        </p>
      </div>
      <div class="place-grid">
        <article v-for="place in places" :key="place.name" v-reveal class="place-card">
          <span>{{ place.kind }}</span>
          <h3>{{ place.name }}</h3>
          <p>{{ place.text }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.city-section {
  background: #e7e0d6;
}

.two-column {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  align-items: center;
  gap: 6vw;
}

.timeline-card {
  padding: 3rem;
  border: 1px solid var(--line);
  background: rgba(255, 250, 242, 0.45);
  text-align: center;
}

.timeline-card span {
  display: block;
  font-family: var(--serif);
  font-size: 0.8rem;
  letter-spacing: 0.15em;
}

.timeline-card strong {
  display: block;
  color: var(--rose-deep);
  font-family: var(--serif);
  font-size: 8rem;
  font-weight: 400;
  line-height: 1;
}

.timeline-card small {
  color: var(--muted);
}

.place-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 1rem;
  margin-top: 3rem;
}

.place-card {
  min-height: 230px;
  padding: 1.5rem;
  border: 1px solid var(--line);
  background: rgba(255, 250, 242, 0.48);
}

.place-card span {
  color: var(--gold);
  font-family: var(--serif);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
}

.place-card h3 {
  margin: 0.5rem 0;
  font-family: var(--serif);
  font-size: 2rem;
}

.place-card p {
  color: var(--muted);
  font-size: 0.9rem;
}

@media (max-width: 900px) {
  .two-column {
    grid-template-columns: minmax(0, 1fr);
  }

  .place-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 600px) {
  .timeline-card {
    padding: 2rem 1rem;
  }

  .place-grid {
    grid-template-columns: 1fr;
  }
}
</style>
