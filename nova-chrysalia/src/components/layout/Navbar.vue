<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { RouterLink } from 'vue-router'

const links = [
  { label: 'Gardenia', to: '/#beginning' },
  { label: 'Victoria', to: '/#victoria' },
  { label: 'Journal', to: '/journal' },
  { label: 'Mysteries', to: '/#mysteries' },
]

const menuOpen = ref(false)
const hidden = ref(false)
let lastScroll = 0

function onScroll() {
  const current = window.scrollY
  hidden.value = current > 80 && current > lastScroll
  if (hidden.value) menuOpen.value = false
  lastScroll = current
}

onMounted(() => window.addEventListener('scroll', onScroll, { passive: true }))
onUnmounted(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :class="{ hidden }" @focusin="hidden = false">
    <RouterLink class="brand" to="/">NOVA CHRYSALIA</RouterLink>
    <nav id="site-nav" class="site-nav" :class="{ open: menuOpen }" aria-label="Main navigation">
      <RouterLink v-for="link in links" :key="link.to" :to="link.to" @click="menuOpen = false">
        {{ link.label }}
      </RouterLink>
    </nav>
    <button
      class="menu-button"
      type="button"
      aria-label="Toggle navigation"
      aria-controls="site-nav"
      :aria-expanded="menuOpen"
      @click="menuOpen = !menuOpen"
    >
      ☰
    </button>
  </header>
</template>

<style scoped>
.site-header {
  position: fixed;
  inset: 0 0 auto;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 4vw;
  background: linear-gradient(to bottom, rgba(244, 238, 229, 0.94), rgba(244, 238, 229, 0));
  transition: transform 0.35s ease;
}

.site-header.hidden {
  transform: translateY(-100%);
}

.brand {
  font-family: var(--serif);
  font-size: 1rem;
  font-weight: 600;
  letter-spacing: 0.18em;
}

.site-nav {
  display: flex;
  gap: 1.6rem;
  font-size: 0.85rem;
}

.site-nav a {
  opacity: 0.72;
  transition: opacity 0.2s ease;
}

.site-nav a:hover {
  opacity: 1;
}

.menu-button {
  display: none;
  border: 0;
  background: transparent;
  color: inherit;
  cursor: pointer;
  font-size: 1.3rem;
}

@media (max-width: 900px) {
  .site-nav {
    display: none;
  }

  .menu-button {
    display: block;
  }

  .site-nav.open {
    position: absolute;
    top: 64px;
    right: 4vw;
    display: flex;
    flex-direction: column;
    gap: 0.8rem;
    padding: 1rem;
    background: rgba(255, 250, 242, 0.96);
    border: 1px solid var(--line);
  }
}
</style>
