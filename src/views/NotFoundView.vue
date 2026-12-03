<script setup>
import PageHero from '@/components/PageHero.vue'
</script>

<template>
  <PageHero
    title="This page doesn’t exist"
    lede="The link may be out of date or the address mistyped. Start again from the home page or explore the areas of global engagement."
  >
    <RouterLink to="/" class="btn btn--gold">Go to the home page</RouterLink>
    <RouterLink to="/global-engagement" class="btn btn--ghost-light">Global engagement</RouterLink>
  </PageHero>
</template>
