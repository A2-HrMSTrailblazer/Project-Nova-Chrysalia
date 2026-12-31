<script setup lang="ts">
import { RouterView } from 'vue-router'
import Footer from '@/components/layout/Footer.vue'
import Navbar from '@/components/layout/Navbar.vue'
import PetalOverlay from '@/components/layout/PetalOverlay.vue'
</script>

<template>
  <PetalOverlay />
  <Navbar />
  <main>
    <RouterView />
  </main>
  <Footer />
</template>
