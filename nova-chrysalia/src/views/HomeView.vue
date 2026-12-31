<script setup lang="ts">
import BeyondSection from '@/components/landing/BeyondSection.vue'
import CharacterCard from '@/components/landing/CharacterCard.vue'
import JournalIntro from '@/components/landing/JournalIntro.vue'
import MysteriesSection from '@/components/landing/MysteriesSection.vue'
import PhilosophySection from '@/components/landing/PhilosophySection.vue'
import StoryHero from '@/components/landing/StoryHero.vue'
import WorldSection from '@/components/landing/WorldSection.vue'
</script>

<template>
  <div>
    <StoryHero />
    <WorldSection />
    <CharacterCard />
    <JournalIntro />
    <PhilosophySection />
    <MysteriesSection />
    <BeyondSection />
  </div>
</template>
