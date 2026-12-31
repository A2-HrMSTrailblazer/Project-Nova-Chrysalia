<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { vReveal } from '@/directives/reveal'
import { loadBookmark } from '@/reading/bookmark'

const hasBookmark = loadBookmark() !== null
</script>

<template>
  <section id="journal-intro" class="journal-intro section-screen">
    <div v-reveal class="section-inner section-copy centered">
      <p class="section-kicker">A STORY THROUGH HER EYES · 04</p>
      <h2>Victoria's Journal</h2>
      <p class="lead">
        The Gardenia Arc is told through Victoria's own words. Her city, her family, her questions,
        and the road that takes her beyond Gardenia.
      </p>
      <RouterLink class="primary-button" to="/journal">
        {{ hasBookmark ? 'Continue reading' : 'Begin reading' }} <span>→</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.journal-intro {
  background: #d9e0d5;
}

.primary-button {
  margin-top: 1rem;
}
</style>
