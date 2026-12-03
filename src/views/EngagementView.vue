<script setup>
import PageHero from '@/components/PageHero.vue'
import SectionHead from '@/components/SectionHead.vue'
import AreaGrid from '@/components/AreaGrid.vue'
import CtaBand from '@/components/CtaBand.vue'

// The world map (components/WorldMap.vue) is held back until the Office supplies a verified list of
// partner countries and institutions.
</script>

<template>
  <PageHero
    title="Global engagement"
    lede="Six areas of responsibility through which Makerere University builds partnerships, moves people and ideas across borders, and welcomes the world to Kampala."
    image="/images/mou-kampala-geopolitics.webp"
    :crumbs="[{ label: 'Global engagement' }]"
  />

  <section class="section section--sand">
    <div class="container">
      <SectionHead kicker="Areas of engagement" title="How Makerere works with the world" />
      <AreaGrid />
    </div>
  </section>

  <CtaBand />
</template>

<style scoped>
.map {
  background: var(--maroon-950);
}
</style>
