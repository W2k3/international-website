<script setup>
import { Mail, Phone } from 'lucide-vue-next'
defineProps({
  person: { type: Object, required: true },
  compact: Boolean,
})
</script>

<template>
  <article class="sc" :class="{ 'sc--compact': compact }">
    <div class="sc__photo"><img :src="person.image" :alt="`Portrait of ${person.name}`" loading="lazy" /></div>
    <div class="sc__body">
      <h3 class="sc__name">{{ person.name }}</h3>
      <p class="sc__role">{{ person.role }}</p>
      <p v-if="person.unit" class="sc__unit">{{ person.unit }}</p>
      <a v-if="person.email" :href="`mailto:${person.email}`" class="sc__mail">
        <Mail :size="15" :stroke-width="1.5" aria-hidden="true" />{{ person.email }}
      </a>
      <a v-if="!compact && person.phone" :href="person.phoneHref" class="sc__mail">
        <Phone :size="15" :stroke-width="1.5" aria-hidden="true" />{{ person.phone }}
      </a>
    </div>
  </article>
</template>

<style scoped>
.sc__photo {
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background: var(--sand);
}
.sc__photo img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 20%;
}
.sc--compact {
  display: grid;
  grid-template-columns: 88px 1fr;
  gap: 18px;
  align-items: center;
}
.sc--compact .sc__photo {
  aspect-ratio: 1;
}
.sc__body {
  padding-top: 18px;
}
.sc--compact .sc__body {
  padding-top: 0;
}
.sc__name {
  font-size: 1.375rem;
  line-height: 1.2;
}
.sc--compact .sc__name {
  font-size: 1.1875rem;
}
.sc__role {
  margin-top: 6px;
  font-size: var(--step-small);
  font-weight: 600;
  color: var(--maroon);
}
.sc__unit {
  margin-top: 2px;
  font-size: var(--step-xs);
  color: var(--ink-3);
}
.sc__bio {
  margin-top: 12px;
  font-size: var(--step-small);
  color: var(--ink-2);
}
.sc__mail {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: var(--step-small);
  color: var(--ink-2);
  text-decoration: none;
  word-break: break-all;
}
.sc__mail:hover {
  color: var(--maroon);
  text-decoration: underline;
}
</style>
