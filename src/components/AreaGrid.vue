<script setup>
import AppIcon from './AppIcon.vue'
import { ArrowRight } from 'lucide-vue-next'
import { areas, areaLink } from '@/data/areas'
</script>

<template>
  <ol class="ag">
    <li v-for="a in areas" :key="a.slug" class="ag__item">
      <RouterLink :to="areaLink(a)" class="ag__card">
        <span class="ag__top">
          <span class="ag__n">{{ a.n }}</span>
          <AppIcon :name="a.icon" :size="26" :stroke-width="1.25" class="ag__icon" />
        </span>
        <span class="ag__title">{{ a.title }}</span>
        <span class="ag__short">{{ a.short }}</span>
        <span class="ag__more">Explore <ArrowRight :size="16" :stroke-width="1.75" aria-hidden="true" /></span>
      </RouterLink>
    </li>
  </ol>
</template>

<style scoped>
.ag {
  display: grid;
  grid-template-columns: 1fr;
  list-style: none;
  margin: 0;
  padding: 0;
  border-top: 1px solid var(--line-strong);
  border-left: 1px solid var(--line-strong);
}
@media (min-width: 640px) {
  .ag {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (min-width: 1000px) {
  .ag {
    grid-template-columns: repeat(3, 1fr);
  }
}
.ag__item {
  border-right: 1px solid var(--line-strong);
  border-bottom: 1px solid var(--line-strong);
}
.ag__card {
  position: relative;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 300px;
  padding: 32px 32px 30px;
  text-decoration: none;
  color: var(--ink);
  background: transparent;
  transition:
    background-color 0.35s ease,
    color 0.35s ease;
}
.ag__card:hover,
.ag__card:focus-visible {
  background: var(--maroon);
  color: var(--on-dark);
}
.ag__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}
.ag__n {
  font-family: var(--serif);
  font-size: 1.125rem;
  color: var(--gold-700);
  transition: color 0.35s ease;
}
.ag__icon {
  color: var(--maroon);
  transition: color 0.35s ease;
}
.ag__card:hover .ag__n,
.ag__card:hover .ag__icon,
.ag__card:focus-visible .ag__n,
.ag__card:focus-visible .ag__icon {
  color: var(--gold-300);
}
.ag__title {
  margin-top: auto;
  padding-top: 48px;
  font-family: var(--serif);
  font-size: 1.625rem;
  line-height: 1.15;
  letter-spacing: -0.015em;
  max-width: 16ch;
}
.ag__short {
  margin-top: 12px;
  font-size: var(--step-small);
  line-height: 1.55;
  color: var(--ink-2);
  transition: color 0.35s ease;
}
.ag__card:hover .ag__short,
.ag__card:focus-visible .ag__short {
  color: var(--on-dark-2);
}
.ag__more {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 20px;
  font-size: var(--step-small);
  font-weight: 600;
}
.ag__more svg {
  transition: transform 0.3s var(--ease-out);
}
.ag__card:hover .ag__more svg {
  transform: translateX(4px);
}
</style>
