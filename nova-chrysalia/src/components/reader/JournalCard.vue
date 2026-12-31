<script setup lang="ts">
import { paragraphId } from '@/reading/bookmark'
import { useTextSize } from '@/reading/textSize'
import type { JournalEntry } from '@/types/story'

defineProps<{
  entry: JournalEntry
}>()

const { size } = useTextSize()
</script>

<template>
  <article class="diary-entry">
    <div class="entry-meta">
      <span class="entry-num">{{ entry.number }}</span>
      <span class="entry-date">{{ entry.date }}</span>
    </div>

    <div class="diary-paper">
      <header class="entry-header">
        <div class="paper-mark" aria-hidden="true">❀</div>
        <h1 class="entry-title">{{ entry.title }}</h1>
        <p class="entry-location">📍 {{ entry.location }}</p>
      </header>

      <div class="diary-body" :style="{ '--text-scale': size / 100 }">
        <p
          v-for="(paragraph, index) in entry.paragraphs"
          :id="paragraphId(index + 1)"
          :key="index"
        >
          {{ paragraph }}
        </p>
      </div>

      <footer class="signature">— {{ entry.author }}</footer>
    </div>
  </article>
</template>

<style scoped>
.diary-entry {
  width: min(920px, 100%);
  margin: auto;
}

.entry-meta {
  display: flex;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 0.8rem;
  color: var(--rose-deep);
  font-family: var(--serif);
  font-size: 0.75rem;
  letter-spacing: 0.18em;
}

.diary-paper {
  padding: clamp(2rem, 5vw, 5rem);
  background: rgba(255, 251, 244, 0.92);
  border: 1px solid rgba(48, 42, 40, 0.11);
  box-shadow: 0 18px 50px rgba(48, 42, 40, 0.08);
}

.entry-header {
  margin-bottom: 2.5rem;
  text-align: center;
}

.paper-mark {
  margin-bottom: 1rem;
  color: var(--rose);
  font-size: 1.5rem;
}

.entry-title {
  font-family: var(--serif);
  font-size: clamp(2.2rem, 5vw, 3.5rem);
  font-weight: 600;
  line-height: 1.1;
}

.entry-location {
  margin-top: 0.6rem;
  color: var(--muted);
  font-family: var(--serif);
  font-size: 1.1rem;
}

.diary-body p {
  margin-bottom: 1.4rem;
  font-size: calc(1.03rem * var(--text-scale));
}

.signature {
  margin-top: 2.5rem;
  font-family: var(--serif);
  font-size: 1.3rem;
  text-align: right;
}

@media (max-width: 600px) {
  .entry-meta {
    flex-direction: column;
    gap: 0.2rem;
  }

  .diary-paper {
    padding: 1.5rem;
  }

  .diary-body p {
    font-size: calc(0.98rem * var(--text-scale));
  }
}
</style>
