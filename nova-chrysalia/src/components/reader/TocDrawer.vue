<script setup lang="ts">
import { ref } from 'vue'
import { RouterLink } from 'vue-router'
import type { JournalEntry } from '@/types/story'

defineProps<{
  entries: JournalEntry[]
  currentId: string
}>()

// A native modal dialog handles Escape, focus and the backdrop for us.
const dialog = ref<HTMLDialogElement>()

function open() {
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="toc-drawer" aria-labelledby="toc-title" @click.self="close">
    <div class="toc-content">
      <header class="toc-header">
        <h2 id="toc-title">Contents</h2>
        <button type="button" aria-label="Close contents" @click="close">✕</button>
      </header>
      <ol>
        <li v-for="entry in entries" :key="entry.id">
          <RouterLink
            :to="`/journal/${entry.id}`"
            :class="{ current: entry.id === currentId }"
            @click="close"
          >
            <span class="toc-title">{{ entry.title }}</span>
            <span class="toc-date">{{ entry.date }}</span>
            <span class="toc-location">{{ entry.location }}</span>
          </RouterLink>
        </li>
      </ol>
    </div>
  </dialog>
</template>

<style scoped>
.toc-drawer {
  width: min(380px, 88vw);
  height: 100dvh;
  max-height: none;
  margin: 0 0 0 auto;
  border: 0;
  border-left: 1px solid var(--line);
  background: #fffaf2;
  color: var(--ink);
}

.toc-drawer::backdrop {
  background: rgba(48, 42, 40, 0.4);
}

.toc-content {
  min-height: 100%;
  padding: 1.5rem;
}

.toc-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;
}

.toc-header h2 {
  font-family: var(--serif);
  font-size: 2rem;
  font-weight: 600;
}

.toc-header button {
  padding: 0.25rem 0.6rem;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
}

ol {
  list-style: none;
}

li {
  border-top: 1px solid var(--line);
}

li a {
  display: flex;
  flex-direction: column;
  padding: 0.7rem 0.8rem;
  line-height: 1.6;
}

li a:hover,
li a.current {
  background: rgba(182, 108, 122, 0.12);
}

.toc-title {
  font-family: var(--serif);
  font-size: 1.2rem;
  font-weight: 600;
}

.toc-date {
  color: var(--rose-deep);
  font-size: 0.8rem;
}

.toc-location {
  color: var(--muted);
  font-family: var(--serif);
}
</style>
