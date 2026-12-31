<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import entriesData from '@/content/entries.json'
import type { JournalEntry } from '@/types/story'
import EntryNavigation from '@/components/reader/EntryNavigation.vue'
import JournalCard from '@/components/reader/JournalCard.vue'
import TextSizeControl from '@/components/reader/TextSizeControl.vue'
import TocDrawer from '@/components/reader/TocDrawer.vue'
import { useBookmark } from '@/reading/bookmark'

const route = useRoute()

const entries: JournalEntry[] = entriesData as JournalEntry[]

const currentEntry = computed<JournalEntry>(() => {
  const entryId = (route.params.id as string) || 'entry-01'
  return entries.find(e => e.id === entryId) || entries[0]
})

const currentIndex = computed(() => entries.indexOf(currentEntry.value))
const previousEntry = computed<JournalEntry | undefined>(() => entries[currentIndex.value - 1])
const nextEntry = computed<JournalEntry | undefined>(() => entries[currentIndex.value + 1])

const toc = ref<InstanceType<typeof TocDrawer>>()

useBookmark(() => currentEntry.value.id)
</script>

<template>
  <div class="reader-container">
    <div class="reader-toolbar">
      <TextSizeControl />
      <button class="contents" type="button" aria-haspopup="dialog" @click="toc?.open()">Contents</button>
    </div>
    <JournalCard :entry="currentEntry" />
    <EntryNavigation :previous="previousEntry" :next="nextEntry" @open-contents="toc?.open()" />
    <TocDrawer ref="toc" :entries="entries" :current-id="currentEntry.id" />
  </div>
</template>

<style scoped>
.reader-container {
  min-height: 100svh;
  padding: 6rem 5vw;
  background:
    linear-gradient(rgba(244, 238, 229, 0.9), rgba(244, 238, 229, 0.9)),
    repeating-linear-gradient(0deg, transparent 0 39px, rgba(80, 102, 83, 0.07) 40px);
}

.reader-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: min(920px, 100%);
  margin: 0 auto 1rem;
}

.contents {
  border: 0;
  border-bottom: 1px solid currentColor;
  background: transparent;
  color: var(--rose-deep);
  cursor: pointer;
  font-family: var(--serif);
  font-size: 1.05rem;
}

@media (max-width: 600px) {
  .reader-container {
    padding-block: 5.5rem 3rem;
  }
}
</style>
