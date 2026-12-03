<script setup>
import { ArrowRight, ArrowUpRight } from 'lucide-vue-next'
defineProps({
  to: { type: String, required: true },
  external: Boolean,
})
</script>

<template>
  <a v-if="external" :href="to" class="link-arrow" target="_blank" rel="noopener">
    <slot /><ArrowUpRight :size="16" :stroke-width="1.75" aria-hidden="true" />
  </a>
  <RouterLink v-else :to="to" class="link-arrow">
    <slot /><ArrowRight :size="16" :stroke-width="1.75" aria-hidden="true" />
  </RouterLink>
</template>
