<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { JournalEntry } from '@/types/story'

defineProps<{
  previous?: JournalEntry
  next?: JournalEntry
}>()

defineEmits<{ openContents: [] }>()
</script>

<template>
  <nav class="entry-navigation" aria-label="Diary entries">
    <RouterLink v-if="previous" class="previous" rel="prev" :to="`/journal/${previous.id}`">
      <span class="direction">← Previous</span>
      <span class="target">{{ previous.title }}</span>
    </RouterLink>
    <button class="contents" type="button" aria-haspopup="dialog" @click="$emit('openContents')">
      Contents
    </button>
    <RouterLink v-if="next" class="next" rel="next" :to="`/journal/${next.id}`">
      <span class="direction">Next →</span>
      <span class="target">{{ next.title }}</span>
    </RouterLink>
  </nav>
</template>

<style scoped>
.entry-navigation {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 1rem;
  width: min(920px, 100%);
  margin: 3rem auto 0;
  font-family: var(--serif);
}

.previous,
.next {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}

.previous {
  grid-column: 1;
}

.contents {
  grid-column: 2;
}

.next {
  grid-column: 3;
  text-align: right;
}

.direction {
  color: var(--rose-deep);
  font-size: 0.95rem;
}

.target {
  font-size: 1.25rem;
  font-weight: 600;
}

.previous:hover .target,
.next:hover .target {
  text-decoration: underline;
  text-underline-offset: 0.2em;
}

.contents {
  padding: 0.5rem 1.1rem;
  border: 1px solid var(--ink);
  background: rgba(255, 250, 242, 0.35);
  color: inherit;
  cursor: pointer;
  transition: background 0.25s ease;
}

.contents:hover {
  background: #fffaf2;
}

@media (max-width: 600px) {
  .entry-navigation {
    grid-template-columns: 1fr 1fr;
  }

  .next {
    grid-column: 2;
  }

  .contents {
    grid-row: 2;
    grid-column: 1 / -1;
  }
}
</style>
